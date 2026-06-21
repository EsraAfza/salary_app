import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NotFound from '../../components/molecules/NotFound';
import FormDataPegawai from '../../components/molecules/Form/FormDataPegawai';
import FormDataJabatan from '../../components/molecules/Form/FormDataJabatan';
import FormSettingPotonganGaji from '../../components/molecules/Form/FormSettingPotonganGaji';
import {
  LoginAdmin, DashboardAdmin, DataPegawai, DataJabatan, DataAbsensi, SettingPotonganGaji, DataGaji, LaporanGaji,
  LaporanAbsensi, SlipGaji, UbahPasswordAdmin, LoginPegawai, DashboardPegawai, DataGajiPegawai, UbahPasswordPegawai
} from '../../pages';

const AppRoutes = () => {
  // Helper to check for the token
  const isAuthenticated = () => !!localStorage.getItem("token");

  return (
    <Routes>
      {/* Public Routes */}
      <Route path='/admin/login' element={<LoginAdmin />} />
      <Route path='/' element={<LoginAdmin />} />
      <Route path='/pegawai/login' element={<LoginPegawai />} />
      
      {/* Protected Admin Routes */}
      <Route path='/admin/dashboard' element={isAuthenticated() ? <DashboardAdmin /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/master-data/data-pegawai' element={isAuthenticated() ? <DataPegawai /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/master-data/data-pegawai/form-data-pegawai' element={isAuthenticated() ? <FormDataPegawai /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/master-data/data-jabatan' element={isAuthenticated() ? <DataJabatan /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/master-data/data-jabatan/form-data-jabatan' element={isAuthenticated() ? <FormDataJabatan /> : <Navigate to="/admin/login" />} />
      
      {/* Transaksi & Laporan */}
      <Route path='/admin/transaksi/data-absensi' element={isAuthenticated() ? <DataAbsensi /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/transaksi/setting-potongan-gaji' element={isAuthenticated() ? <SettingPotonganGaji /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/transaksi/setting-potongan-gaji/form-setting-potongan-gaji' element={isAuthenticated() ? <FormSettingPotonganGaji /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/transaksi/data-gaji' element={isAuthenticated() ? <DataGaji /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/laporan/laporan-gaji' element={isAuthenticated() ? <LaporanGaji /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/laporan/laporan-absensi' element={isAuthenticated() ? <LaporanAbsensi /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/laporan/slip-gaji' element={isAuthenticated() ? <SlipGaji /> : <Navigate to="/admin/login" />} />
      <Route path='/admin/pengaturan/ubah-password' element={isAuthenticated() ? <UbahPasswordAdmin /> : <Navigate to="/admin/login" />} />

      {/* Pegawai Routes */}
      <Route path='/pegawai/dashboard' element={<DashboardPegawai />} />
      <Route path='/pegawai/data-gaji' element={<DataGajiPegawai />} />
      <Route path='/pegawai/pengaturan/ubah-password' element={<UbahPasswordPegawai />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;