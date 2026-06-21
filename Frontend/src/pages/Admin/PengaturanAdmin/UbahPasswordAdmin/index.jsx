import React from 'react';
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';

const UbahPasswordAdmin = () => {
    // 1. Define the handler to intercept the submission
    const handleSavePassword = (e) => {
        e.preventDefault(); 
        alert("Password berhasil diubah!");
        // Add your logic to update password here
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Ubah Password' />
            
            {/* 2. REMOVE action='#' and use onSubmit={handleSavePassword} */}
            <form onSubmit={handleSavePassword}>
                <div className='p-6.5'>
                    <label className='block mb-2'>Password Baru</label>
                    <input type='password' className='w-full border p-3 mb-4' required />
                    
                    {/* 3. Ensure your button is type="submit" */}
                    <button type="submit">
                        <ButtonOne>
                            <span>Simpan Password</span>
                        </ButtonOne>
                    </button>
                </div>
            </form>
        </DefaultLayoutAdmin>
    )
}
export default UbahPasswordAdmin;