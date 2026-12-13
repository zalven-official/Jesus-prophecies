import { lazy, Suspense } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// The report is long, so it is only downloaded when someone asks for it.
const SourcesContent = lazy(() => import('@/components/sources-content'));

export function Sources() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            className="absolute bottom-3 left-3 h-9 rounded-full"
            variant="outline"
          />
        }
      >
        Sources
      </DialogTrigger>
      <DialogContent className="flex max-h-[85svh] flex-col sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Sources</DialogTitle>
        </DialogHeader>
        {/* Only this part scrolls, so the close button stays in reach. */}
        <div className="min-h-0 min-w-0 overflow-y-auto">
          <Suspense fallback={<p role="status">Loading…</p>}>
            <SourcesContent />
          </Suspense>
        </div>
      </DialogContent>
    </Dialog>
  );
}
