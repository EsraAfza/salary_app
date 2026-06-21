import React from 'react';
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { TfiPrinter } from 'react-icons/tfi';

const LaporanGaji = () => {
    // 1. Define the handler to stop the reload
    const handlePrint = (e) => {
        e.preventDefault(); 
        alert("Mencetak Laporan Gaji...");
        // Add your logic to trigger the report here
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Laporan Gaji Pegawai' />
            
            {/* 2. REMOVE action='#' and use onSubmit={handlePrint} */}
            <form onSubmit={handlePrint}>
                <div className='p-6.5'>
                    {/* ... your inputs ... */}
                    
                    {/* 3. Ensure button is type="submit" */}
                    <button type="submit">
                        <ButtonOne>
                            <span>Cetak Laporan Gaji</span> <TfiPrinter />
                        </ButtonOne>
                    </button>
                </div>
            </form>
        </DefaultLayoutAdmin>
    )
}
export default LaporanGaji;