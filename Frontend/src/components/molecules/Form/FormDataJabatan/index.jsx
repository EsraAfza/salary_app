import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';

const FormDataJabatan = () => {
    const navigate = useNavigate();
    const handleSave = (e) => {
        e.preventDefault();
        alert("Data saved successfully!");
        navigate("/admin/master-data/data-jabatan");
    };

    return (
        <DefaultLayoutAdmin>
            <form onSubmit={handleSave}>
                <div className='p-6.5 bg-white'>
                    <label className='block mb-2'>Jabatan</label>
                    <input type='text' className='w-full border p-3 mb-4' required />
                    
                    <label className='block mb-2'>Gaji Pokok</label>
                    <input type='number' className='w-full border p-3 mb-4' required />

                    <div className='flex gap-3'>
                        <button type="submit" className="w-full bg-primary text-white p-3">
                            Simpan
                        </button>
                        <Link to="/admin/master-data/data-jabatan" className="w-full bg-gray-500 text-white p-3 text-center">
                            Kembali
                        </Link>
                    </div>
                </div>
            </form>
        </DefaultLayoutAdmin>
    );
};
export default FormDataJabatan;