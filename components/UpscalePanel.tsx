/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface UpscalePanelProps {
  onApplyUpscale: () => void;
  isLoading: boolean;
}

const UpscalePanel: React.FC<UpscalePanelProps> = ({ onApplyUpscale, isLoading }) => {
  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col items-center gap-4 animate-fade-in backdrop-blur-sm">
      <h3 className="text-xl font-bold text-center text-gray-200">AI Image Upscaling</h3>
      <p className="text-md text-gray-400 text-center max-w-md">
        Enhance the resolution and detail of your image. This process uses AI to intelligently increase the image size and clarity.
      </p>
      
      <button
        onClick={onApplyUpscale}
        className="w-full max-w-xs mt-4 bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
        disabled={isLoading}
      >
        {isLoading ? 'Upscaling...' : 'Upscale Image'}
      </button>
    </div>
  );
};

export default UpscalePanel;
