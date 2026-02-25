'use client';

import Button from '@/components/button/component';
import Table from '@/components/table/component';
import Header from '@/components/header/component';
import Footer from '@/components/footer/component';
import Loader from '@/components/loader/component';
import Sidebar from '@/components/sidebar/component';
import Login from '@/components/login/component';
import Signup from '@/components/signup/component';
export default function ComponentsDemo() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Component Showcase</h1>
        <p className="text-lg text-gray-600 mb-12">
          All generated components for Test8
        </p>
        
        
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Button</h2>
          <div className="flex gap-4">
            <Button />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Table</h2>
          <Table />
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 px-6">Header</h2>
          <Header />
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 px-6">Footer</h2>
          <Footer />
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Loader</h2>
          <div className="flex justify-center p-8">
            <Loader />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Sidebar</h2>
          <div className="h-96 border border-gray-200 rounded">
            <Sidebar />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Login</h2>
          <div className="max-w-md mx-auto">
            <Login />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Signup</h2>
          <div className="max-w-md mx-auto">
            <Signup />
          </div>
        </div>
      </div>
    </main>
  );
}
