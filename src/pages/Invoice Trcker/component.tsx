import React, { useEffect } from 'react';

const InvoiceGenerator = () => {
    useEffect(() => {
        window.open('http://api.feed.qburst.build/api/v1/sso/auth/login?service=invoiceGenerator');
    }, []);
    return (
        <div>Invoice Generator</div>
    )
};

export default InvoiceGenerator;
