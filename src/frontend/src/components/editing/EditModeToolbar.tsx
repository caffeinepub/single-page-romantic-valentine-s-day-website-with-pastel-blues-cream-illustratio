import { Button } from '@/components/ui/button';
import { Edit, Save, X, RotateCcw } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface EditModeToolbarProps {
  isEditMode: boolean;
  onEnterEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onReset: () => void;
}

export function EditModeToolbar({
  isEditMode,
  onEnterEdit,
  onSave,
  onCancel,
  onReset,
}: EditModeToolbarProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      {!isEditMode ? (
        <>
          <Button
            onClick={onEnterEdit}
            className="bg-powder-blue hover:bg-powder-blue-dark text-cream shadow-soft"
            size="lg"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Page
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                size="lg"
                className="bg-cream border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-cream border-powder-blue">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-powder-blue-dark">
                  Reset to Defaults?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-powder-blue-dark/70">
                  This will restore all sections to their original content. Your custom photos and text will be lost. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={onReset}
                  className="bg-powder-blue hover:bg-powder-blue-dark text-cream"
                >
                  Reset
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      ) : (
        <>
          <Button
            onClick={onSave}
            className="bg-powder-blue hover:bg-powder-blue-dark text-cream shadow-soft"
            size="lg"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
          <Button
            onClick={onCancel}
            variant="outline"
            size="lg"
            className="bg-cream border-powder-blue text-powder-blue-dark hover:bg-powder-blue/10"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </>
      )}
    </div>
  );
}
