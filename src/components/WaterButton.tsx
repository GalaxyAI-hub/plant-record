import React, { useState } from 'react';
import { PlantStatus } from '../types';
import { PLANT_STATUS_OPTIONS } from '../constants';
import { Droplets, Camera, Plus, X } from 'lucide-react';

interface WaterButtonProps {
  plantId: string;
  plantName: string;
  onWater: (plantId: string, status?: PlantStatus, photoUrl?: string, notes?: string) => void;
  disabled?: boolean;
}

export const WaterButton: React.FC<WaterButtonProps> = ({
  plantId,
  plantName,
  onWater,
  disabled = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<PlantStatus | undefined>();
  const [notes, setNotes] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<string | undefined>();
  const [isWatering, setIsWatering] = useState(false);

  const handleWaterClick = async () => {
    if (isWatering) return;
    
    setIsWatering(true);
    
    try {
      await onWater(plantId, selectedStatus, selectedPhoto, notes);
      
      // 重置表单
      setIsExpanded(false);
      setSelectedStatus(undefined);
      setNotes('');
      setSelectedPhoto(undefined);
    } catch (error) {
      console.error('浇水失败:', error);
    } finally {
      setIsWatering(false);
    }
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedPhoto(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setSelectedPhoto(undefined);
  };

  return (
    <div className="relative">
      {/* 主要浇水按钮 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        disabled={disabled || isWatering}
        className={`btn-primary flex items-center space-x-2 px-6 py-3 ${
          isExpanded ? 'bg-morandi-pink hover:bg-morandi-light-pink' : ''
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Droplets className={`w-5 h-5 ${isWatering ? 'animate-bounce' : ''}`} />
        <span>{isWatering ? '浇水中...' : '浇水'}</span>
        <Plus className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-45' : ''}`} />
      </button>

      {/* 扩展面板 */}
      {isExpanded && (
        <div className="absolute top-full left-0 right-0 mt-2 card animate-slide-up z-10 min-w-[300px]">
          <div className="space-y-4">
            {/* 标题 */}
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-gray-800">记录浇水</h4>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-morandi-gray hover:text-morandi-dark-gray transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 植物名称 */}
            <div className="text-sm text-morandi-gray">
              为 <span className="font-medium text-morandi-green">{plantName}</span> 浇水
            </div>

            {/* 状态选择 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                植物状态（可选）
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PLANT_STATUS_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedStatus(option.value as PlantStatus)}
                    className={`px-3 py-2 text-sm rounded-lg border-2 transition-all duration-200 ${
                      selectedStatus === option.value
                        ? 'border-morandi-green bg-morandi-green/10 text-morandi-green'
                        : 'border-morandi-light-gray text-morandi-gray hover:border-morandi-green/50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 照片上传 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                拍照记录（可选）
              </label>
              
              {selectedPhoto ? (
                <div className="relative">
                  <img
                    src={selectedPhoto}
                    alt="植物照片"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    onClick={removePhoto}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-morandi-light-gray rounded-lg p-6 text-center cursor-pointer hover:border-morandi-green transition-colors">
                    <Camera className="w-8 h-8 text-morandi-gray mx-auto mb-2" />
                    <span className="text-sm text-morandi-gray">点击拍照或选择照片</span>
                  </div>
                </label>
              )}
            </div>

            {/* 备注 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                备注（可选）
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="记录今天的养护心得..."
                className="input-field w-full resize-none"
                rows={3}
              />
            </div>

            {/* 确认按钮 */}
            <button
              onClick={handleWaterClick}
              disabled={isWatering}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <Droplets className={`w-5 h-5 ${isWatering ? 'animate-bounce' : ''}`} />
              <span>{isWatering ? '记录中...' : '确认浇水'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};