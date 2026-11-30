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

export default function TermsConditions({ content, companyInfo, seo }: LegalPageProps) {
    return (
        <LegalPageTemplate
            title="Términos y Condiciones"
            subtitle="Condiciones generales de uso, naturaleza informativa del catálogo digital, solicitudes de cotización y propiedad industrial de Plásticos JalMex."
            content={content}
            companyInfo={companyInfo}
            seo={seo}
            activeSlug="terminos-y-condiciones"
        />
    );
}
