import React from 'react';
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { TfiPrinter } from 'react-icons/tfi';

const SlipGaji = () => {
    // 1. Create a function to handle the print action and prevent reload
    const handlePrint = (e) => {
        e.preventDefault(); 
        alert("Mencetak Slip Gaji...");
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Slip Gaji' />
            
            {/* 2. Remove action='#' and add onSubmit={handlePrint} */}
            <form onSubmit={handlePrint}>
                <div className='p-6.5'>
                    {/* ... your existing input fields ... */}

                    {/* 3. Ensure your button is type="submit" */}
                    <button type="submit">
                        <ButtonOne>
                            <span>Cetak Slip Gaji</span> <TfiPrinter />
                        </ButtonOne>
                    </button>
                </div>
            </form>
        </DefaultLayoutAdmin>
    )
}
export default SlipGaji;