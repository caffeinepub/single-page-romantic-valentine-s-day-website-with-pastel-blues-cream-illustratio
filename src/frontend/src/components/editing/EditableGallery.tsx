import { useState } from 'react';
import { Upload, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useFileDataUrl } from '@/hooks/useFileDataUrl';
import type { GalleryItem } from '@/content/editableDefaults';

interface EditableGalleryProps {
  items: GalleryItem[];
  isEditMode: boolean;
  onChange: (items: GalleryItem[]) => void;
}

export function EditableGallery({ items, isEditMode, onChange }: EditableGalleryProps) {
  const { handleFileSelect, isLoading, error } = useFileDataUrl();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleImageChange = async (index: number, file: File | null, url: string | null) => {
    if (file) {
      const dataUrl = await handleFileSelect(file);
      if (dataUrl) {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], src: dataUrl };
        onChange(newItems);
      }
    } else if (url) {
      const newItems = [...items];
      newItems[index] = { ...newItems[index], src: url };
      onChange(newItems);
    }
  };

  const handleCaptionChange = (index: number, caption: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], caption };
    onChange(newItems);
  };

  if (!isEditMode) {
    return (
      <div className="photo-gallery">
        {items.map((photo, index) => (
          <div key={index} className="photo-card group">
            <div className="photo-card-inner">
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
              />
              <div className="photo-overlay">
                <p className="text-white text-lg font-medium">{photo.caption}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-cream border-2 border-powder-blue rounded-2xl p-6 shadow-soft"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Image Preview */}
            <div>
              <Label className="text-powder-blue-dark font-semibold mb-2 block">
                Photo {index + 1}
              </Label>
              <div className="aspect-square rounded-xl overflow-hidden bg-powder-blue/10 mb-4">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Image Upload/URL Controls */}
              <div className="space-y-3">
                <div>
                  <Label htmlFor={`file-${index}`} className="text-powder-blue-dark text-sm mb-1 block">
                    Upload New Image
                  </Label>
                  <Input
                    id={`file-${index}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageChange(index, file, null);
                    }}
                    disabled={isLoading}
                    className="border-powder-blue"
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-powder-blue/30" />
                  <span className="text-powder-blue-dark/60 text-sm">or</span>
                  <div className="flex-1 h-px bg-powder-blue/30" />
                </div>
                
                <div>
                  <Label htmlFor={`url-${index}`} className="text-powder-blue-dark text-sm mb-1 block">
                    Image URL
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={`url-${index}`}
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      value={editingIndex === index ? item.src : ''}
                      onChange={(e) => {
                        setEditingIndex(index);
                        handleImageChange(index, null, e.target.value);
                      }}
                      className="border-powder-blue"
                    />
                  </div>
                </div>
              </div>
              
              {error && (
                <p className="text-sm text-red-500 mt-2">{error}</p>
              )}
            </div>

            {/* Caption Editor */}
            <div>
              <Label htmlFor={`caption-${index}`} className="text-powder-blue-dark font-semibold mb-2 block">
                Caption
              </Label>
              <Textarea
                id={`caption-${index}`}
                value={item.caption}
                onChange={(e) => handleCaptionChange(index, e.target.value)}
                placeholder="Enter a caption for this photo..."
                className="border-powder-blue min-h-[120px]"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
