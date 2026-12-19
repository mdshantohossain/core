
import { PackageSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ProductEmptyStateProps = {
    onAddProduct: () => void;
};

export function ProductEmptyState({
                                      onAddProduct,
                                  }: ProductEmptyStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-dashed px-6 py-12 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
                <PackageSearch className="size-7 text-muted-foreground" />
            </div>

            <h3 className="text-lg font-semibold">
                No products found
            </h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Your product catalog is empty. Add your first product
                to start managing inventory.
            </p>

            <Button className="mt-5" onClick={onAddProduct}>
                Add your first product
            </Button>
        </div>
    );
}
