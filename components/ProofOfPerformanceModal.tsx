import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Camera, 
  Video, 
  X, 
  CheckCircle, 
  Upload,
  RotateCcw,
  Play,
  Pause,
  Settings,
  AlertTriangle,
  Info
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProofOfPerformanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (proofData: any) => void;
  campaign?: any;
}

type ProofStep = 'photo' | 'video' | 'send';

export function ProofOfPerformanceModal({
  isOpen,
  onClose,
  onSubmit,
  campaign
}: ProofOfPerformanceModalProps) {
  const [currentStep, setCurrentStep] = useState<ProofStep>('photo');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [capturedVideo, setCapturedVideo] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startCamera = async () => {
    try {
      setCameraError(null);
      setPermissionDenied(false);
      
      // Check if we have camera permissions
      if (navigator.permissions) {
        try {
          const cameraPermission = await navigator.permissions.query({ name: 'camera' as PermissionName });
          if (cameraPermission.state === 'denied') {
            setPermissionDenied(true);
            setCameraError('Camera access is blocked. Please enable camera permissions in your browser settings.');
            return;
          }
        } catch (e) {
          // Permissions API not available, continue with getUserMedia
        }
      }

      const constraints = { 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'environment' // Use back camera if available
        }, 
        audio: currentStep === 'video'
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setIsCapturing(true);
      setCameraError(null);
      toast.success('Camera started successfully');
    } catch (error: any) {
      console.error('Error accessing camera:', error);
      
      if (error.name === 'NotAllowedError') {
        setPermissionDenied(true);
        setCameraError('Camera access was denied. Please allow camera permissions and try again.');
        toast.error('Camera permission denied. Please check your browser settings.');
      } else if (error.name === 'NotFoundError') {
        setCameraError('No camera found on this device.');
        toast.error('No camera detected on your device.');
      } else if (error.name === 'NotReadableError') {
        setCameraError('Camera is already in use by another application.');
        toast.error('Camera is being used by another application.');
      } else if (error.name === 'OverconstrainedError') {
        setCameraError('Camera does not support the requested settings.');
        toast.error('Camera constraints not supported.');
      } else {
        setCameraError('Unable to access camera. Please check your browser settings and permissions.');
        toast.error('Unable to access camera. Please check permissions.');
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCapturing(false);
    setIsRecording(false);
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const photoUrl = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedPhoto(photoUrl);
        stopCamera();
        toast.success('Photo captured successfully!');
      }
    }
  };

  const startVideoRecording = () => {
    if (streamRef.current) {
      try {
        const options = {
          mimeType: 'video/webm;codecs=vp9' // Try vp9 first
        };
        
        // Fallback mime types if vp9 is not supported
        let mediaRecorder;
        if (MediaRecorder.isTypeSupported(options.mimeType)) {
          mediaRecorder = new MediaRecorder(streamRef.current, options);
        } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
          mediaRecorder = new MediaRecorder(streamRef.current, { mimeType: 'video/webm;codecs=vp8' });
        } else if (MediaRecorder.isTypeSupported('video/webm')) {
          mediaRecorder = new MediaRecorder(streamRef.current, { mimeType: 'video/webm' });
        } else {
          mediaRecorder = new MediaRecorder(streamRef.current);
        }

        const chunks: BlobPart[] = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunks.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'video/webm' });
          const videoUrl = URL.createObjectURL(blob);
          setCapturedVideo(videoUrl);
          stopCamera();
          toast.success('Video captured successfully!');
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start();
        setIsRecording(true);
        setRecordingTime(0);

        // Start recording timer
        recordingIntervalRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      } catch (error) {
        console.error('Error starting video recording:', error);
        toast.error('Failed to start video recording');
      }
    }
  };

  const stopVideoRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const handleNext = () => {
    if (currentStep === 'photo') {
      if (capturedPhoto) {
        setCurrentStep('video');
      } else {
        toast.error('Please capture a photo first');
      }
    } else if (currentStep === 'video') {
      if (capturedVideo) {
        setCurrentStep('send');
      } else {
        toast.error('Please capture a video first');
      }
    }
  };

  const handleSendProof = () => {
    if (!agreeToTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    if (!capturedPhoto || !capturedVideo) {
      toast.error('Please capture both photo and video proof');
      return;
    }

    const proofData = {
      photo: capturedPhoto,
      video: capturedVideo,
      timestamp: new Date().toISOString(),
      campaignId: campaign?.id,
      type: 'proof-of-performance'
    };

    onSubmit(proofData);
    handleClose();
  };

  const handleClose = () => {
    stopCamera();
    setCapturedPhoto(null);
    setCapturedVideo(null);
    setCurrentStep('photo');
    setAgreeToTerms(false);
    setRecordingTime(0);
    setCameraError(null);
    setPermissionDenied(false);
    onClose();
  };

  const retakePhoto = () => {
    setCapturedPhoto(null);
    startCamera();
  };

  const retakeVideo = () => {
    setCapturedVideo(null);
    startCamera();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'photo': return 'Add Proof - Photo';
      case 'video': return 'Add Proof - Video';
      case 'send': return 'Add Proof - Review & Send';
      default: return 'Add Proof';
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 'photo': return 'Capture a photo showing the installed advertisement';
      case 'video': return 'Record a video demonstrating the installation';
      case 'send': return 'Review your captured proof and send to the media buyer';
      default: return 'Provide proof of performance for your campaign';
    }
  };

  const openBrowserSettings = () => {
    toast.info('Go to your browser settings and enable camera permissions for this site', {
      duration: 5000
    });
  };

  const getActionButton = () => {
    switch (currentStep) {
      case 'photo':
        if (capturedPhoto) {
          return (
            <div className="flex space-x-2">
              <Button variant="outline" onClick={retakePhoto}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake
              </Button>
              <Button onClick={handleNext}>
                Next
              </Button>
            </div>
          );
        }
        return (
          <Button onClick={capturePhoto} disabled={!isCapturing}>
            <Camera className="w-4 h-4 mr-2" />
            Capture Photo
          </Button>
        );
        
      case 'video':
        if (capturedVideo) {
          return (
            <div className="flex space-x-2">
              <Button variant="outline" onClick={retakeVideo}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake
              </Button>
              <Button onClick={handleNext}>
                Next
              </Button>
            </div>
          );
        }
        return (
          <Button 
            onClick={isRecording ? stopVideoRecording : startVideoRecording}
            disabled={!isCapturing}
            variant={isRecording ? "destructive" : "default"}
          >
            {isRecording ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Stop Recording ({formatTime(recordingTime)})
              </>
            ) : (
              <>
                <Video className="w-4 h-4 mr-2" />
                Start Recording
              </>
            )}
          </Button>
        );
        
      case 'send':
        return (
          <Button 
            onClick={handleSendProof}
            disabled={!agreeToTerms}
          >
            Send Proof
          </Button>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="flex flex-row items-center justify-between">
          <div>
            <DialogTitle>{getStepTitle()}</DialogTitle>
            <DialogDescription className="mt-1">
              {getStepDescription()}
            </DialogDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClose}>
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step Navigation */}
          <div className="flex justify-center space-x-8">
            <button
              onClick={() => currentStep !== 'photo' && setCurrentStep('photo')}
              className={`flex flex-col items-center space-y-2 ${
                currentStep === 'photo' ? 'text-blue-600' : 'text-gray-400'
              }`}
              disabled={currentStep === 'photo'}
            >
              <div className={`p-2 rounded-lg border-2 ${
                currentStep === 'photo' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
              }`}>
                <Camera className="w-5 h-5" />
              </div>
              {capturedPhoto && (
                <CheckCircle className="w-4 h-4 text-green-500 -mt-1" />
              )}
            </button>
            
            <button
              onClick={() => capturedPhoto && currentStep !== 'video' && setCurrentStep('video')}
              className={`flex flex-col items-center space-y-2 ${
                currentStep === 'video' ? 'text-blue-600' : 
                capturedPhoto ? 'text-gray-600' : 'text-gray-400'
              }`}
              disabled={!capturedPhoto || currentStep === 'video'}
            >
              <div className={`p-2 rounded-lg border-2 ${
                currentStep === 'video' ? 'border-blue-600 bg-blue-50' : 
                capturedPhoto ? 'border-gray-300' : 'border-gray-300'
              }`}>
                <Video className="w-5 h-5" />
              </div>
              {capturedVideo && (
                <CheckCircle className="w-4 h-4 text-green-500 -mt-1" />
              )}
            </button>
          </div>

          {/* Error Alert */}
          {cameraError && (
            <Alert variant={permissionDenied ? "destructive" : "default"}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span className="mr-2">{cameraError}</span>
                {permissionDenied && (
                  <Button variant="outline" size="sm" onClick={openBrowserSettings}>
                    <Settings className="w-4 h-4 mr-1" />
                    Settings
                  </Button>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Content Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center min-h-[300px] flex flex-col items-center justify-center">
            {currentStep === 'send' ? (
              <div className="space-y-6">
                <div className="text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg">Ready to Send Proof</h3>
                  <p className="text-muted-foreground">
                    Photo and video captured successfully. Review and send to media buyer.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {capturedPhoto && (
                    <div className="space-y-2">
                      <p className="text-sm">Photo Proof</p>
                      <img 
                        src={capturedPhoto} 
                        alt="Captured proof" 
                        className="w-full h-32 object-cover rounded-lg border"
                      />
                    </div>
                  )}
                  
                  {capturedVideo && (
                    <div className="space-y-2">
                      <p className="text-sm">Video Proof</p>
                      <video 
                        src={capturedVideo} 
                        className="w-full h-32 object-cover rounded-lg border"
                        controls
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Camera/Preview Area */}
                {(capturedPhoto && currentStep === 'photo') ? (
                  <div className="space-y-4">
                    <img 
                      src={capturedPhoto} 
                      alt="Captured proof" 
                      className="max-w-full max-h-64 object-contain rounded-lg"
                    />
                    <p className="text-muted-foreground">Photo captured successfully</p>
                  </div>
                ) : (capturedVideo && currentStep === 'video') ? (
                  <div className="space-y-4">
                    <video 
                      src={capturedVideo} 
                      className="max-w-full max-h-64 object-contain rounded-lg"
                      controls
                    />
                    <p className="text-muted-foreground">Video captured successfully</p>
                  </div>
                ) : isCapturing ? (
                  <div className="space-y-4">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      playsInline
                      className="max-w-full max-h-64 object-contain rounded-lg bg-black"
                    />
                    {isRecording && (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-sm">Recording... {formatTime(recordingTime)}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                      <Camera className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">
                        {currentStep === 'photo' ? 'Capture Photo Proof' : 'Capture Video Proof'}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {currentStep === 'photo' 
                          ? 'Take a photo to show the installation progress'
                          : 'Record a video to demonstrate the installation'
                        }
                      </p>
                      
                      {permissionDenied && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                          <div className="flex items-start space-x-3">
                            <Info className="w-5 h-5 text-yellow-600 mt-0.5" />
                            <div className="text-sm">
                              <p className="font-medium text-yellow-800">Camera Permission Required</p>
                              <p className="text-yellow-700 mt-1">
                                To capture proof photos and videos, please:
                              </p>
                              <ol className="list-decimal list-inside text-yellow-700 mt-2 space-y-1">
                                <li>Click the camera icon in your address bar</li>
                                <li>Select "Allow" for camera access</li>
                                <li>Try again</li>
                              </ol>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {!isCapturing && (
                      <Button onClick={startCamera} variant="outline">
                        <Camera className="w-4 h-4 mr-2" />
                        Start Camera
                      </Button>
                    )}
                  </div>
                )}
                
                <canvas ref={canvasRef} style={{ display: 'none' }} />
              </>
            )}
          </div>

          {/* Terms and Action */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={setAgreeToTerms}
              />
              <label htmlFor="terms" className="text-sm">
                I agree to the{' '}
                <span className="text-blue-600 hover:underline cursor-pointer">
                  Terms and Conditions
                </span>
              </label>
            </div>

            <div className="flex justify-end">
              {getActionButton()}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}