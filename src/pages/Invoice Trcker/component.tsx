import React, { useEffect } from 'react';
import UILayout from '../../components/UI-layout/UI-layout';

const InvoiceGenerator = () => {
    useEffect(() => {
        window.open('http://api.feed.qburst.build/api/v1/sso/auth/login?service=invoiceGenerator');
    }, []);
    return (
        <div>
            {' '}
            <UILayout
                heading="Invoice Generator"
            ></UILayout>
        </div>
    );
};

export default InvoiceGenerator;
