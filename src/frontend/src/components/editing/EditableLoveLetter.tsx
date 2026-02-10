import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, MoveUp, MoveDown } from 'lucide-react';

interface EditableLoveLetterProps {
  paragraphs: string[];
  isEditMode: boolean;
  onChange: (paragraphs: string[]) => void;
}

export function EditableLoveLetter({ paragraphs, isEditMode, onChange }: EditableLoveLetterProps) {
  const handleParagraphChange = (index: number, value: string) => {
    const newParagraphs = [...paragraphs];
    newParagraphs[index] = value;
    onChange(newParagraphs);
  };

  const handleAddParagraph = () => {
    onChange([...paragraphs, '']);
  };

  const handleDeleteParagraph = (index: number) => {
    if (paragraphs.length > 1) {
      const newParagraphs = paragraphs.filter((_, i) => i !== index);
      onChange(newParagraphs);
    }
  };

  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const newParagraphs = [...paragraphs];
      [newParagraphs[index - 1], newParagraphs[index]] = [newParagraphs[index], newParagraphs[index - 1]];
      onChange(newParagraphs);
    }
  };

  const handleMoveDown = (index: number) => {
    if (index < paragraphs.length - 1) {
      const newParagraphs = [...paragraphs];
      [newParagraphs[index], newParagraphs[index + 1]] = [newParagraphs[index + 1], newParagraphs[index]];
      onChange(newParagraphs);
    }
  };

  if (!isEditMode) {
    return (
      <div className="love-letter">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="letter-paragraph">
            {paragraph}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <div
          key={index}
          className="bg-cream border-2 border-powder-blue rounded-2xl p-4 shadow-soft"
        >
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <Textarea
                value={paragraph}
                onChange={(e) => handleParagraphChange(index, e.target.value)}
                placeholder="Enter paragraph text..."
                className="border-powder-blue min-h-[80px]"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <Button
                onClick={() => handleMoveUp(index)}
                disabled={index === 0}
                variant="outline"
                size="icon"
                className="border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10"
              >
                <MoveUp className="w-4 h-4" />
              </Button>
              
              <Button
                onClick={() => handleMoveDown(index)}
                disabled={index === paragraphs.length - 1}
                variant="outline"
                size="icon"
                className="border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10"
              >
                <MoveDown className="w-4 h-4" />
              </Button>
              
              <Button
                onClick={() => handleDeleteParagraph(index)}
                disabled={paragraphs.length === 1}
                variant="outline"
                size="icon"
                className="border-powder-blue text-red-500 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
      
      <Button
        onClick={handleAddParagraph}
        variant="outline"
        className="w-full border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Paragraph
      </Button>
    </div>
  );
}
