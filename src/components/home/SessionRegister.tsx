'use client';

import './index.css';
import React from 'react';
import { ERouteTable } from '@/constants/route';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';

export default function SessionRegister() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  return (
    <div className='flex items-center pt-6 md:pt-40 px-6 md:px-10'>
      <div className='max-w-[1200px] w-full rounded-2xl mx-auto flex flex-col justify-center session-register h-[500px] relative overflow-hidden'>
        {/* Overlay */}
        <div className='absolute inset-0 bg-black/50 z-0'></div>

        {/* Nội dung */}
        <div className='relative z-10 text-center px-6'>
          <div className='text-white text-lg md:text-xl font-medium'>
            Anh Hùng sử Việt
          </div>
          <div className='text-white text-3xl md:text-5xl font-semibold mt-2 leading-snug'>
            Hành trình làm chủ lịch sử của bạn bắt đầu bằng một bước - vươn tay
            ra.
          </div>
          <div className='w-full flex justify-center mt-6'>
            <div
              onClick={() => {
                if (!isAuthenticated) {
                  router.push(ERouteTable.REGISTER);
                }
              }}
              role='presentation'
              className='w-max bg-white text-black px-5 py-2 rounded-full cursor-pointer font-semibold hover:bg-gray-100 transition'
            >
              Tham gia ngay hôm nay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
