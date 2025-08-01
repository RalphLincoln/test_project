import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { ZoomIn, ZoomOut } from 'lucide-react';
import previewImage from 'figma:asset/89befc6dd7e87284c3eb4d62ec228b1c6e5e3142.png';

interface PhotoPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  imageName: string;
}

export function PhotoPreviewModal({ isOpen, onClose, imageUrl, imageName }: PhotoPreviewModalProps) {
  const [zoom, setZoom] = useState([50]); // Default zoom at 50%
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Convert zoom slider value (0-100) to actual zoom scale (0.1x to 3x)
  const zoomScale = 0.1 + (zoom[0] / 100) * 2.9;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - imagePosition.x,
      y: e.clientY - imagePosition.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    setImagePosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetZoom = () => {
    setZoom([50]);
    setImagePosition({ x: 0, y: 0 });
  };

  const zoomIn = () => {
    setZoom([Math.min(zoom[0] + 10, 100)]);
  };

  const zoomOut = () => {
    setZoom([Math.max(zoom[0] - 10, 0)]);
  };

  // Calculate actual image dimensions for display
  const getImageDimensions = () => {
    // Assuming a 24ft x 76ft billboard ratio for display
    const aspectRatio = 76 / 24; // width / height
    const baseHeight = 400;
    const baseWidth = baseHeight * aspectRatio;
    
    return {
      width: baseWidth * zoomScale,
      height: baseHeight * zoomScale
    };
  };

  const dimensions = getImageDimensions();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle>Preview photo</DialogTitle>
          <DialogDescription>
            Adjust your photo to fit the billboard dimensions (24ft tall × 76ft wide). Use the zoom slider and drag the image to position it perfectly within the billboard frame.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6">
          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-4">
            <Button variant="outline" onClick={onClose}>
              Back
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={onClose}>
              Done
            </Button>
          </div>

          {/* Image Preview Container */}
          <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ height: '500px' }}>
            {/* Billboard Frame Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${previewImage})` }}
            />
            
            {/* Draggable Image Overlay */}
            <div
              className="absolute inset-0 cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  transform: `translate(calc(-50% + ${imagePosition.x}px), calc(-50% + ${imagePosition.y}px)) scale(${zoomScale})`,
                  transition: isDragging ? 'none' : 'transform 0.2s ease'
                }}
              >
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="max-w-none select-none"
                  style={{
                    width: `${dimensions.width}px`,
                    height: `${dimensions.height}px`,
                    objectFit: 'cover'
                  }}
                  draggable={false}
                />
              </div>
            </div>

            {/* Zoom Controls Overlay */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={zoomIn}
                className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={zoomOut}
                className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
            </div>

            {/* Reset Button */}
            <div className="absolute top-4 left-4">
              <Button
                size="sm"
                variant="secondary"
                onClick={resetZoom}
                className="bg-white/90 hover:bg-white text-xs"
              >
                Reset View
              </Button>
            </div>
          </div>

          {/* Image Info */}
          <div className="text-center mt-4 mb-4">
            <p className="text-sm text-muted-foreground">*24ft tall x 76ft wide</p>
          </div>

          {/* Zoom Slider */}
          <div className="flex items-center space-x-4 mb-6">
            <ZoomOut className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1">
              <Slider
                value={zoom}
                onValueChange={setZoom}
                max={100}
                min={0}
                step={1}
                className="w-full"
              />
            </div>
            <ZoomIn className="w-4 h-4 text-muted-foreground" />
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="text-sm">
              <p className="font-medium text-blue-900 mb-2">How to adjust your photo:</p>
              <ul className="text-blue-700 space-y-1">
                <li>• Use the zoom slider below to resize your image</li>
                <li>• Click and drag the image to reposition it within the billboard frame</li>
                <li>• Use the + and - buttons for quick zoom adjustments</li>
                <li>• Click "Reset View" to return to the original position and size</li>
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}