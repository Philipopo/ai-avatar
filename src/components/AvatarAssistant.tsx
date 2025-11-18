import React from 'react';

export interface AvatarAssistantProps {
  faceImage?: string;
}

export const AvatarAssistant: React.FC<AvatarAssistantProps> = ({ faceImage }) => {
  return (
    <div style={{
      width: 200,
      height: 200,
      border: '2px dashed #666',
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fafafa',
      color: '#555',
      margin: 20
    }}>
      {faceImage ? '✨ Face Loaded' : '🤖 Avatar Assistant'}
    </div>
  );
};