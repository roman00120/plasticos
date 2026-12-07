export interface Role {
    id: number;
    name: string;
    slug: string;
    description?: string;
    permissions?: Permission[];
    users_count?: number;
}

export interface Permission {
    id: number;
    name: string;
    slug: string;
    module: string;
    description?: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    is_active: boolean;
    email_verified_at?: string | null;
    last_login_at?: string;
    role?: Role;
    permissions?: string[];
}

export interface Category {
    id: number;
    parent_id?: number | null;
    name: string;
    slug: string;
    description?: string;
    image_path?: string;
    is_active: boolean;
    is_featured: boolean;
    order: number;
    children?: Category[];
    products_count?: number;
}

export interface ProductImage {
    id: number;
    product_id: number;
    image_path: string;
    url: string;
    alt_text?: string;
    is_primary: boolean;
    order: number;
}

export interface ProductAttribute {
    id?: number;
    product_id?: number;
    name: string;
    value: string;
    order: number;
}

export interface Product {
    id: number;
    category_id: number;
    subcategory_id?: number | null;
    sku: string;
    name: string;
    slug: string;
    short_description?: string;
    description?: string;
    material_type?: string;
    capacity_volume?: string;
    neck_finish?: string;
    is_featured: boolean;
    is_active: boolean;
    order: number;
    created_at?: string;
    category?: Category;
    subcategory?: Category;
    images?: ProductImage[];
    primary_image?: ProductImage;
    attributes?: ProductAttribute[];
    whatsapp_inquiry_url?: string;
}

export interface ActivityLog {
    id: number;
    user_id?: number | null;
    user_name: string;
    action: string;
    module: string;
    subject_id?: number | null;
    subject_label?: string | null;
    ip_address?: string | null;
    user_agent?: string | null;
    created_at: string;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

export interface SEOData {
    title?: string;
    description?: string;
    image?: string | null;
    canonical?: string;
}

export interface QuoteCartItem {
    productId: number;
    quantity: number;
}

export interface QuoteCartProduct {
    id: number;
    name: string;
    sku: string;
    slug: string;
    image_url?: string | null;
    quantity: number;
    material_type?: string;
    neck_finish?: string;
    capacity_volume?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
    company_settings: {
        company_name: string;
        whatsapp_number: string;
        whatsapp_clean_number?: string | null;
        whatsapp_is_configured?: boolean;
        whatsapp_purchases_number?: string;
        whatsapp_purchases_clean_number?: string | null;
        whatsapp_purchases_is_configured?: boolean;
        whatsapp_multi_quote_template?: string | null;
        phone_office?: string;
        email_contact?: string;
    };
    nav_categories?: { id: number; name: string; slug: string }[];
};
