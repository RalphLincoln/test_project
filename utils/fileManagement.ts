export interface FileValidationOptions {
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  allowedExtensions?: string[];
}

export interface FileValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export class FileManager {
  static validateFile(file: File, options: FileValidationOptions = {}): FileValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check file size
    if (options.maxSize && file.size > options.maxSize) {
      errors.push(`File size (${this.formatFileSize(file.size)}) exceeds maximum allowed size (${this.formatFileSize(options.maxSize)})`);
    }

    // Check MIME type
    if (options.allowedTypes && !options.allowedTypes.includes(file.type)) {
      errors.push(`File type "${file.type}" is not allowed`);
    }

    // Check file extension
    if (options.allowedExtensions) {
      const extension = this.getFileExtension(file.name);
      if (!options.allowedExtensions.includes(extension)) {
        errors.push(`File extension "${extension}" is not allowed`);
      }
    }

    // Check for potentially dangerous files
    const dangerousExtensions = ['.exe', '.bat', '.cmd', '.scr', '.com', '.pif', '.vbs', '.js'];
    const extension = this.getFileExtension(file.name);
    if (dangerousExtensions.includes(extension.toLowerCase())) {
      errors.push(`File type "${extension}" is not allowed for security reasons`);
    }

    // Warnings for large files
    if (file.size > 50 * 1024 * 1024) { // 50MB
      warnings.push(`Large file size (${this.formatFileSize(file.size)}) may take longer to upload`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  static getFileExtension(filename: string): string {
    return filename.slice(filename.lastIndexOf('.'));
  }

  static getFileType(file: File): 'image' | 'video' | 'audio' | 'document' {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return 'document';
  }

  static createFilePreview(file: File): Promise<string | null> {
    return new Promise((resolve) => {
      const fileType = this.getFileType(file);
      
      if (fileType === 'image') {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string || null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      } else {
        resolve(null);
      }
    });
  }

  static async processFilesBatch(
    files: File[],
    onProgress?: (processed: number, total: number) => void,
    onFileProcessed?: (file: File, index: number, result: any) => void
  ): Promise<any[]> {
    const results: any[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      try {
        // Process individual file (this could include validation, preview generation, etc.)
        const validation = this.validateFile(file);
        const preview = await this.createFilePreview(file);
        
        const result = {
          file,
          validation,
          preview,
          processed: true
        };
        
        results.push(result);
        
        if (onFileProcessed) {
          onFileProcessed(file, i, result);
        }
        
        if (onProgress) {
          onProgress(i + 1, files.length);
        }
      } catch (error) {
        const result = {
          file,
          error: error instanceof Error ? error.message : 'Unknown error',
          processed: false
        };
        
        results.push(result);
        
        if (onFileProcessed) {
          onFileProcessed(file, i, result);
        }
      }
    }
    
    return results;
  }

  static groupFilesByType(files: File[]): Record<string, File[]> {
    const groups: Record<string, File[]> = {
      image: [],
      video: [],
      audio: [],
      document: []
    };

    files.forEach(file => {
      const type = this.getFileType(file);
      groups[type].push(file);
    });

    return groups;
  }

  static sortFilesBySize(files: File[], ascending: boolean = false): File[] {
    return [...files].sort((a, b) => {
      return ascending ? a.size - b.size : b.size - a.size;
    });
  }

  static sortFilesByName(files: File[], ascending: boolean = true): File[] {
    return [...files].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      
      if (ascending) {
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      } else {
        return nameA > nameB ? -1 : nameA < nameB ? 1 : 0;
      }
    });
  }

  static filterFilesByType(files: File[], types: string[]): File[] {
    return files.filter(file => {
      return types.some(type => file.type.startsWith(type));
    });
  }

  static calculateTotalSize(files: File[]): number {
    return files.reduce((total, file) => total + file.size, 0);
  }

  static deduplicateFiles(files: File[]): File[] {
    const unique = new Map<string, File>();
    
    files.forEach(file => {
      const key = `${file.name}-${file.size}-${file.lastModified}`;
      if (!unique.has(key)) {
        unique.set(key, file);
      }
    });
    
    return Array.from(unique.values());
  }

  static createDownloadLink(file: File, filename?: string): void {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Upload simulation utilities
  static simulateUploadProgress(
    onProgress: (progress: number) => void,
    duration: number = 2000,
    onComplete?: () => void
  ): () => void {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        onProgress(100);
        clearInterval(interval);
        if (onComplete) onComplete();
      } else {
        onProgress(progress);
      }
    }, duration / 20);

    // Return cleanup function
    return () => clearInterval(interval);
  }

  static async simulateNetworkDelay(min: number = 100, max: number = 1000): Promise<void> {
    const delay = Math.random() * (max - min) + min;
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}

// File type configurations for different spaces
export const FILE_SPACE_CONFIGS = {
  'print-ads': {
    name: 'Print Advertisements',
    allowedTypes: ['image/jpeg', 'image/png', 'image/tiff', 'application/pdf'],
    maxSize: 100 * 1024 * 1024, // 100MB
    maxFiles: 10,
    requirements: ['Min 300 DPI', 'CMYK color space preferred']
  },
  'digital-assets': {
    name: 'Digital Assets',
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm'],
    maxSize: 200 * 1024 * 1024, // 200MB
    maxFiles: 15,
    requirements: ['RGB color space', 'Web-optimized formats']
  },
  'brand-guidelines': {
    name: 'Brand Guidelines',
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/png', 'application/zip'],
    maxSize: 50 * 1024 * 1024, // 50MB
    maxFiles: 5,
    requirements: ['PDF format preferred', 'Complete brand documentation']
  },
  'audio-video': {
    name: 'Audio & Video Content',
    allowedTypes: ['video/mp4', 'video/avi', 'video/mov', 'audio/mp3', 'audio/wav', 'audio/aac'],
    maxSize: 500 * 1024 * 1024, // 500MB
    maxFiles: 8,
    requirements: ['High quality formats', 'Broadcast ready']
  },
  'legal-docs': {
    name: 'Legal & Compliance',
    allowedTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    maxSize: 25 * 1024 * 1024, // 25MB
    maxFiles: 10,
    requirements: ['Signed documents', 'Legal compliance materials']
  },
  'backup-versions': {
    name: 'Backup & Versions',
    allowedTypes: ['*'], // Allow all types
    maxSize: 1024 * 1024 * 1024, // 1GB
    maxFiles: 20,
    requirements: ['Archive and backup files']
  }
};