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

export default function PrivacyNotice({ content, companyInfo, seo }: LegalPageProps) {
    return (
        <LegalPageTemplate
            title="Aviso de Privacidad"
            subtitle="Conozca cómo recabamos, utilizamos, protegemos y garantizamos sus derechos sobre sus datos personales conforme a la legislación mexicana."
            content={content}
            companyInfo={companyInfo}
            seo={seo}
            activeSlug="aviso-de-privacidad"
        />
    );
}
