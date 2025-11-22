import React, { useState } from 'react';
import { PlantType } from '../types';
import { X, Leaf, Sprout, Flower, TreePine } from 'lucide-react';

interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlant: (plant: {
    name: string;
    type: PlantType;
    description?: string;
    imageUrl?: string;
  }) => void;
}

const PLANT_TYPES = [
  { type: PlantType.GREEN_VINE, label: '绿萝类', icon: Leaf, color: 'text-green-600' },
  { type: PlantType.SUCCULENT, label: '多肉植物', icon: Sprout, color: 'text-blue-600' },
  { type: PlantType.CACTUS, label: '仙人掌', icon: Sprout, color: 'text-yellow-600' },
  { type: PlantType.SPIDER_PLANT, label: '吊兰类', icon: Flower, color: 'text-purple-600' },
  { type: PlantType.MONEY_TREE, label: '发财树', icon: TreePine, color: 'text-emerald-600' },
];

export const AddPlantModal: React.FC<AddPlantModalProps> = ({
  isOpen,
  onClose,
  onAddPlant
}) => {
  const [formData, setFormData] = useState({
    name: '',
    type: PlantType.GREEN_VINE,
    description: '',
    imageUrl: ''
  });
  const [selectedType, setSelectedType] = useState<PlantType>(PlantType.GREEN_VINE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddPlant({
        name: formData.name.trim(),
        type: selectedType,
        description: formData.description.trim(),
        imageUrl: formData.imageUrl.trim()
      });
      
      // 重置表单
      setFormData({
        name: '',
        type: PlantType.GREEN_VINE,
        description: '',
        imageUrl: ''
      });
      setSelectedType(PlantType.GREEN_VINE);
      onClose();
    } catch (error) {
      console.error('添加植物失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTypeSelect = (type: PlantType) => {
    setSelectedType(type);
    setFormData(prev => ({ ...prev, type }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 遮罩层 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 模态框 */}
      <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* 头部 */}
        <div className="flex items-center justify-between p-6 border-b border-morandi-light-gray">
          <h2 className="text-xl font-semibold text-gray-800">添加新植物</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-morandi-light-gray transition-colors"
          >
            <X className="w-5 h-5 text-morandi-gray" />
          </button>
        </div>

        {/* 内容 */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* 植物类型选择 */}
          <div>
            <label className="block text-sm font-medium text-morandi-dark-gray mb-3">
              选择植物类型
            </label>
            <div className="grid grid-cols-2 gap-3">
              {PLANT_TYPES.map(({ type, label, icon: Icon, color }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleTypeSelect(type)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                    selectedType === type
                      ? 'border-morandi-green bg-morandi-light-green/20'
                      : 'border-morandi-light-gray hover:border-morandi-gray'
                  }`}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-1 ${color}`} />
                  <span className="text-xs text-morandi-dark-gray">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 植物名称 */}
          <div>
            <label htmlFor="plant-name" className="block text-sm font-medium text-morandi-dark-gray mb-2">
              植物名称 *
            </label>
            <input
              id="plant-name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="给你的植物起个名字"
              className="input-field"
              required
            />
          </div>

          {/* 描述 */}
          <div>
            <label htmlFor="plant-description" className="block text-sm font-medium text-morandi-dark-gray mb-2">
              描述信息（可选）
            </label>
            <textarea
              id="plant-description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="添加一些描述，比如品种、习性等"
              className="input-field min-h-[80px] resize-none"
              rows={3}
            />
          </div>

          {/* 图片URL */}
          <div>
            <label htmlFor="plant-image" className="block text-sm font-medium text-morandi-dark-gray mb-2">
              图片链接（可选）
            </label>
            <input
              id="plant-image"
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
              placeholder="https://example.com/plant.jpg"
              className="input-field"
            />
            <p className="text-xs text-morandi-gray mt-1">
              可以输入植物图片的链接地址，或者留空使用默认图片
            </p>
          </div>

          {/* 提交按钮 */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-morandi-light-gray rounded-xl text-morandi-dark-gray hover:bg-morandi-light-gray transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!formData.name.trim() || isSubmitting}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '添加中...' : '添加植物'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};