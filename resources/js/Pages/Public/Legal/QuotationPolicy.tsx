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

export default function QuotationPolicy({ content, companyInfo, seo }: LegalPageProps) {
    return (
        <LegalPageTemplate
            title="Política de Cotizaciones"
            subtitle="Guía clara y transparente sobre cómo explorar envases, compilar su lista, generar el mensaje de cotización para WhatsApp y recibir atención personalizada."
            content={content}
            companyInfo={companyInfo}
            seo={seo}
            activeSlug="politica-de-cotizaciones"
        />
    );
}
