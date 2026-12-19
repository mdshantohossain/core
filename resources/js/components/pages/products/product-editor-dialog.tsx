
import { useEffect, useState } from 'react';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import type { Product } from '@/types/catalog';

export type ProductFormValues = {
    name: string;
    sku: string;
    price: string;
    stock: string;
};

type ProductEditorDialogProps = {
    open: boolean;
    product: Product | null;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: ProductFormValues) => void;
};

const initialValues: ProductFormValues = {
    name: '',
    sku: '',
    price: '',
    stock: '',
};

export function ProductEditorDialog({
                                        open,
                                        product,
                                        onOpenChange,
                                        onSubmit,
                                    }: ProductEditorDialogProps) {
    const [values, setValues] =
        useState<ProductFormValues>(initialValues);

    const [errors, setErrors] =
        useState<Partial<Record<keyof ProductFormValues, string>>>({});

    useEffect(() => {
        if (product) {
            setValues({
                name: product.name ?? '',
                sku: product.sku ?? '',
                price: String(product.price ?? ''),
                stock: String(product.stock ?? ''),
            });
        } else {
            setValues(initialValues);
        }

        setErrors({});
    }, [product, open]);

    const handleChange = (
        field: keyof ProductFormValues,
        value: string,
    ) => {
        setValues((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));
    };

    const validate = () => {
        const newErrors: Partial<
            Record<keyof ProductFormValues, string>
        > = {};

        if (!values.name.trim()) {
            newErrors.name = 'Product name is required.';
        } else if (values.name.trim().length < 2) {
            newErrors.name = 'Product name must be at least 2 characters.';
        }

        if (!values.sku.trim()) {
            newErrors.sku = 'SKU is required.';
        }

        const price = Number(values.price);

        if (values.price.trim() === '') {
            newErrors.price = 'Price is required.';
        } else if (!Number.isFinite(price) || price < 0) {
            newErrors.price = 'Price must be a valid non-negative number.';
        }

        const stock = Number(values.stock);

        if (values.stock.trim() === '') {
            newErrors.stock = 'Stock is required.';
        } else if (
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            newErrors.stock = 'Stock must be a non-negative integer.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) {
            return;
        }

        onSubmit(values);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>
                        {product ? 'Edit Product' : 'Add Product'}
                    </DialogTitle>

                    <DialogDescription>
                        {product
                            ? 'Update the product information below.'
                            : 'Enter the details to create a new product.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="product-name">
                            Product Name
                        </Label>

                        <Input
                            id="product-name"
                            value={values.name}
                            onChange={(e) =>
                                handleChange('name', e.target.value)
                            }
                            placeholder="e.g. Wireless Mouse"
                        />

                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="product-sku">SKU</Label>

                        <Input
                            id="product-sku"
                            value={values.sku}
                            onChange={(e) =>
                                handleChange('sku', e.target.value)
                            }
                            placeholder="e.g. WM-001"
                        />

                        {errors.sku && (
                            <p className="text-sm text-destructive">
                                {errors.sku}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="product-price">
                                Price (৳)
                            </Label>

                            <Input
                                id="product-price"
                                type="number"
                                min="0"
                                step="0.01"
                                value={values.price}
                                onChange={(e) =>
                                    handleChange('price', e.target.value)
                                }
                                placeholder="0.00"
                            />

                            {errors.price && (
                                <p className="text-sm text-destructive">
                                    {errors.price}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="product-stock">
                                Stock Quantity
                            </Label>

                            <Input
                                id="product-stock"
                                type="number"
                                min="0"
                                step="1"
                                value={values.stock}
                                onChange={(e) =>
                                    handleChange('stock', e.target.value)
                                }
                                placeholder="0"
                            />

                            {errors.stock && (
                                <p className="text-sm text-destructive">
                                    {errors.stock}
                                </p>
                            )}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">
                            {product ? 'Save Changes' : 'Create Product'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
