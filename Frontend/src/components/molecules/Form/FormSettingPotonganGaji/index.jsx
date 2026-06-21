import React from 'react';
import { Link } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne, ButtonTwo, ButtonThree } from '../../..';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';

const FormDataPegawai = () => {
  const handleSave = (e) => { e.preventDefault(); alert("Data Pegawai disimpan!"); };
  return (
    <DefaultLayoutAdmin>
      <BreadcrumbAdmin pageName='Form Pegawai' />
      <form onSubmit={handleSave}>
        <div className='p-6.5'>
          {/* Keep all your original inputs here */}
          <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
            <button type="submit"><ButtonOne><span>Simpan</span></ButtonOne></button>
            <button type="reset"><ButtonTwo><span>Reset</span></ButtonTwo></button>
            <Link to="/admin/master-data/data-pegawai"><ButtonThree><span>Kembali</span></ButtonThree></Link>
          </div>
        </div>
      </form>
    </DefaultLayoutAdmin>
  )
}
export default FormDataPegawai;