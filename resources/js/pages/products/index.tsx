
import { useState } from 'react';
import { Head } from '@inertiajs/react';

import type { Product } from '@/types/catalog';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Package,
} from 'lucide-react';
import {ProductEditorDialog, ProductFormValues} from "@/components/pages/products/product-editor-dialog";
import {ProductEmptyState} from "@/components/pages/products/product-empty-state";


export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);

    const [searchTerm, setSearchTerm] = useState('');

    const [dialogOpen, setDialogOpen] = useState(false);

    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const filteredProducts = products.filter((product) => {
        const search = searchTerm.toLowerCase();

        return (
            product.name.toLowerCase().includes(search) ||
            product.sku.toLowerCase().includes(search)
        );
    });

    const handleAddProduct = () => {
        setSelectedProduct(null);
        setDialogOpen(true);
    };

    const handleEditProduct = (product: Product) => {
        setSelectedProduct(product);
        setDialogOpen(true);
    };

    const handleDeleteProduct = (product: Product) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`,
        );

        if (!confirmed) {
            return;
        }

        setProducts((previous) =>
            previous.filter((item) => item.id !== product.id),
        );
    };

    const handleSubmitProduct = (values: ProductFormValues) => {
        if (selectedProduct) {
            // Edit
            setProducts((previous) =>
                previous.map((product) =>
                    product.id === selectedProduct.id
                        ? {
                            ...product,
                            name: values.name.trim(),
                            sku: values.sku.trim(),
                            price: values.price,
                            stock: Number(values.stock),
                        }
                        : product,
                ),
            );
        } else {
            // Create
            const newProduct: Product = {
                id:
                    products.length > 0
                        ? Math.max(...products.map((p) => p.id)) + 1
                        : 1,
                name: values.name.trim(),
                sku: values.sku.trim(),
                price: values.price,
                stock: Number(values.stock),
            };

            setProducts((previous) => [newProduct, ...previous]);
        }

        setDialogOpen(false);
        setSelectedProduct(null);
    };

    return (
        <>
            <Head title="Products" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Products
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage your product catalog and stock.
                        </p>
                    </div>

                    <Button onClick={handleAddProduct}>
                        <Plus className="mr-2 size-4" />
                        Add Product
                    </Button>
                </div>

                {/* Product Table Card */}
                <div className="rounded-xl border bg-card">
                    <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold">
                                All Products
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {products.length} total products
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                                className="pl-9"
                            />
                        </div>
                    </div>

                    {filteredProducts.length === 0 ? (
                        searchTerm ? (
                            <div className="flex min-h-[250px] flex-col items-center justify-center px-6 text-center">
                                <Package className="mb-3 size-10 text-muted-foreground" />

                                <h3 className="font-medium">
                                    No matching products
                                </h3>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Try another search term.
                                </p>
                            </div>
                        ) : (
                            <div className="p-4">
                                <ProductEmptyState
                                    onAddProduct={handleAddProduct}
                                />
                            </div>
                        )
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>
                                            Product Name
                                        </TableHead>

                                        <TableHead>SKU</TableHead>

                                        <TableHead>Price</TableHead>

                                        <TableHead>Stock</TableHead>

                                        <TableHead className="text-right">
                                            Actions
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {filteredProducts.map((product) => (
                                        <TableRow key={product.id}>
                                            <TableCell className="font-medium">
                                                {product.name}
                                            </TableCell>

                                            <TableCell className="text-muted-foreground">
                                                {product.sku}
                                            </TableCell>

                                            <TableCell>
                                                ৳{' '}
                                                {Number(
                                                    product.price,
                                                ).toLocaleString()}
                                            </TableCell>

                                            <TableCell>
                                                <span
                                                    className={
                                                        product.stock <= 5
                                                            ? 'font-medium text-destructive'
                                                            : ''
                                                    }
                                                >
                                                    {product.stock}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleEditProduct(
                                                                product,
                                                            )
                                                        }
                                                        title="Edit product"
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() =>
                                                            handleDeleteProduct(
                                                                product,
                                                            )
                                                        }
                                                        title="Delete product"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </div>
            </div>

            {/* Shared Add/Edit Dialog */}
            <ProductEditorDialog
                open={dialogOpen}
                product={selectedProduct}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmitProduct}
            />
        </>
    );
}
