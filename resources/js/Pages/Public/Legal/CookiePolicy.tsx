import React from 'react';
import { SEOData } from '@/types';
import LegalPageTemplate from '@/Components/Public/LegalPageTemplate';

interface LegalPageProps {
    content: string;
    companyInfo: {
        business_name: string;
        trade_name: string;
        rfc: string;
        address: string;
        privacy_email: string;
        contact_email: string;
        phone_office: string;
        whatsapp_number: string;
        last_updated: string;
        is_draft?: boolean;
    };
    seo: SEOData;
}

export default function CookiePolicy({ content, companyInfo, seo }: LegalPageProps) {
    return (
        <LegalPageTemplate
            title="Política de Cookies"
            subtitle="Información transparente sobre el uso de cookies técnicas estrictamente necesarias y almacenamiento local (localStorage) en nuestro catálogo digital."
            content={content}
            companyInfo={companyInfo}
            seo={seo}
            activeSlug="politica-de-cookies"
        />
    );
}
