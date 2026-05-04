import React from 'react';

const PrepVideos = ({ videos, title = 'Recommended Prep Videos', className = '' }) => {
  if (!videos || videos.length === 0) return null;

  return (
    <div className={`bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
        📺 {title}
      </h3>
      <div className="space-y-3">
        {videos.map((video, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all">
            <div className="flex-shrink-0 w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              ▶️
            </div>
            <div className="flex-1 min-w-0">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-900 hover:text-blue-600 text-sm block mb-1"
              >
                {video.title}
              </a>
              {video.skill && (
                <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block">
                  💡 {video.skill}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrepVideos;
