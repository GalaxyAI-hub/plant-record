import React, { useState, useEffect } from 'react';
import { Plant, WateringRecord, PlantStatus } from '../types';
import { usePlants } from '../hooks/usePlants';
import { useWatering } from '../hooks/useWatering';
import { useAppStore } from '../store/appStore';
import { formatDateChinese, formatDateTime } from '../utils/dateUtils';
import { Droplets, Calendar, Image as ImageIcon, MessageSquare, ChevronLeft, X, ZoomIn } from 'lucide-react';

interface PlantHistoryPageProps {
  plantId: string;
  onBack: () => void;
}

export const PlantHistoryPage: React.FC<PlantHistoryPageProps> = ({ plantId, onBack }) => {
  const { getPlant } = usePlants();
  const { wateringRecords } = useWatering();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [plantRecords, setPlantRecords] = useState<WateringRecord[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    // 获取植物信息
    const plantData = getPlant(plantId);
    setPlant(plantData);

    // 获取该植物的所有浇水记录，按时间倒序排列
    const records = wateringRecords
      .filter(record => record.plantId === plantId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    setPlantRecords(records);
  }, [plantId, getPlant, wateringRecords]);

  if (!plant) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-morandi-gray">植物信息加载失败</p>
            <button
              onClick={onBack}
              className="btn-primary mt-4 flex items-center space-x-2 mx-auto"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>返回</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 分页逻辑
  const totalPages = Math.ceil(plantRecords.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const currentRecords = plantRecords.slice(startIndex, startIndex + recordsPerPage);

  // 获取所有有图片的记录
  const imageRecords = plantRecords.filter(record => record.photoUrl);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-morandi-light-gray transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-morandi-gray" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{plant.name}</h1>
              <p className="text-morandi-gray">{plant.type}</p>
            </div>
          </div>
          
          {/* 植物信息卡片 */}
          <div className="card bg-morandi-light-green/20 border-morandi-green">
            <div className="flex items-center space-x-4">
              {plant.imageUrl ? (
                <img
                  src={plant.imageUrl}
                  alt={plant.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
              ) : (
                <div className="w-16 h-16 bg-morandi-light-gray rounded-xl flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-morandi-gray" />
                </div>
              )}
              <div>
                <p className="text-sm text-morandi-dark-gray">总浇水次数</p>
                <p className="text-2xl font-bold text-morandi-green">{plantRecords.length}</p>
              </div>
            </div>
            {plant.description && (
              <p className="text-sm text-morandi-dark-gray mt-3">{plant.description}</p>
            )}
          </div>
        </div>

        {/* 图片展示区域 */}
        {imageRecords.length > 0 && (
          <div className="card mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
              <ImageIcon className="w-5 h-5 text-morandi-blue" />
              <span>成长记录</span>
              <span className="text-sm text-morandi-gray">({imageRecords.length} 张图片)</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {imageRecords.slice(0, 8).map((record, index) => (
                <div
                  key={record.id}
                  className="relative group cursor-pointer"
                  onClick={() => setSelectedImage(record.photoUrl!)}
                >
                  <img
                    src={record.photoUrl}
                    alt={`浇水记录 ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg group-hover:opacity-80 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center transition-opacity">
                    <ZoomIn className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">
                    {formatDateChinese(record.date)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 浇水历史记录 */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center space-x-2">
            <Droplets className="w-5 h-5 text-morandi-blue" />
            <span>浇水历史</span>
            <span className="text-sm text-morandi-gray">({plantRecords.length} 条记录)</span>
          </h2>

          {currentRecords.length === 0 ? (
            <div className="text-center py-8">
              <Droplets className="w-12 h-12 text-morandi-gray mx-auto mb-4" />
              <p className="text-morandi-gray">还没有浇水记录</p>
              <p className="text-sm text-morandi-gray mt-2">给植物浇一次水，开始记录它的成长吧！</p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentRecords.map((record) => (
                <div key={record.id} className="border-l-4 border-morandi-blue pl-4 py-3 hover:bg-morandi-light-blue/10 rounded-r-lg transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="w-4 h-4 text-morandi-blue" />
                        <span className="text-sm font-medium text-gray-800">
                          {formatDateTime(record.date)}
                        </span>
                        {record.status && (
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === PlantStatus.EXCELLENT ? 'bg-green-100 text-green-700' :
                            record.status === PlantStatus.NEED_ATTENTION ? 'bg-yellow-100 text-yellow-700' :
                            record.status === PlantStatus.NORMAL ? 'bg-orange-100 text-orange-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {record.status === PlantStatus.EXCELLENT ? '生长良好' :
                             record.status === PlantStatus.NEED_ATTENTION ? '需要关注' :
                             record.status === PlantStatus.NORMAL ? '状态一般' : '状态不错'}
                          </span>
                        )}
                      </div>
                      
                      {record.notes && (
                        <div className="flex items-start space-x-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-morandi-gray mt-0.5" />
                          <p className="text-sm text-morandi-dark-gray">{record.notes}</p>
                        </div>
                      )}

                      {record.photoUrl && (
                        <div className="mt-2">
                          <img
                            src={record.photoUrl}
                            alt="植物照片"
                            className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => setSelectedImage(record.photoUrl)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 分页 */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-lg border border-morandi-light-gray text-morandi-dark-gray hover:bg-morandi-light-gray disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                上一页
              </button>
              
              <div className="flex space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      currentPage === page
                        ? 'bg-morandi-blue text-white'
                        : 'border border-morandi-light-gray text-morandi-dark-gray hover:bg-morandi-light-gray'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-lg border border-morandi-light-gray text-morandi-dark-gray hover:bg-morandi-light-gray disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 图片放大查看模态框 */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <img
              src={selectedImage}
              alt="植物照片"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};