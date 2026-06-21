import React from 'react';
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { TfiPrinter } from 'react-icons/tfi';

const LaporanAbsensi = () => {
    // This function stops the page from reloading
    const handlePrint = (e) => {
        e.preventDefault(); 
        alert("Mencetak Laporan...");
        // Add your printing logic here
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Laporan Absensi Pegawai' />
            
            {/* 1. Use onSubmit={handlePrint} instead of action='#' */}
            <form onSubmit={handlePrint}>
                <div className='p-6.5'>
                    
                    {/* ... Keep all your existing inputs exactly as they are here ... */}

                    {/* 2. Ensure your button is type="submit" */}
                    <button type="submit">
                        <ButtonOne>
                            <span>Cetak Laporan</span> <TfiPrinter />
                        </ButtonOne>
                    </button>
                </div>
            </form>
        </DefaultLayoutAdmin>
    )
}

export default LaporanAbsensi;
