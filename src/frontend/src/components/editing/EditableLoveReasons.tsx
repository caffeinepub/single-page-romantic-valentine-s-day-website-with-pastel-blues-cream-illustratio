import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { LoveReason } from '@/content/editableDefaults';

interface EditableLoveReasonsProps {
  reasons: LoveReason[];
  isEditMode: boolean;
  onChange: (reasons: LoveReason[]) => void;
}

export function EditableLoveReasons({ reasons, isEditMode, onChange }: EditableLoveReasonsProps) {
  const handleReasonChange = (index: number, field: 'title' | 'text', value: string) => {
    const newReasons = [...reasons];
    newReasons[index] = { ...newReasons[index], [field]: value };
    onChange(newReasons);
  };

  if (!isEditMode) {
    return (
      <div className="love-cards-grid">
        {reasons.map((reason, index) => (
          <div key={index} className="love-card">
            <div className="floating-medium inline-block mb-4">
              <img
                src="/assets/generated/daisy-icon.dim_256x256.png"
                alt=""
                className="w-16 h-16 mx-auto"
              />
            </div>
            <h3 className="text-xl font-semibold text-powder-blue-dark mb-3">
              {reason.title}
            </h3>
            <p className="text-powder-blue-dark/80 leading-relaxed">
              {reason.text}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {reasons.map((reason, index) => (
        <div
          key={index}
          className="bg-cream border-2 border-powder-blue rounded-2xl p-6 shadow-soft"
        >
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/assets/generated/daisy-icon.dim_256x256.png"
              alt=""
              className="w-12 h-12"
            />
            <h3 className="text-lg font-semibold text-powder-blue-dark">
              Reason {index + 1}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor={`reason-title-${index}`} className="text-powder-blue-dark text-sm mb-1 block">
                Title
              </Label>
              <Input
                id={`reason-title-${index}`}
                value={reason.title}
                onChange={(e) => handleReasonChange(index, 'title', e.target.value)}
                placeholder="Enter a title..."
                className="border-powder-blue"
              />
            </div>
            
            <div>
              <Label htmlFor={`reason-text-${index}`} className="text-powder-blue-dark text-sm mb-1 block">
                Description
              </Label>
              <Textarea
                id={`reason-text-${index}`}
                value={reason.text}
                onChange={(e) => handleReasonChange(index, 'text', e.target.value)}
                placeholder="Describe why you love them..."
                className="border-powder-blue min-h-[100px]"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
