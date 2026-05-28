'use client';

import React from 'react';
import '../index.css';
import Image from 'next/image';
import { BannerCenter, BannerLeft, BannerRight } from '@/constants/images';
import { useRouter } from 'next/navigation';
import { ERouteTable } from '@/constants/route';
import IconPlay from '../../../../public/icon-svg/home/IconPlay';
import IconArrowHome from '../../../../public/icon-svg/home/IconArrowHome';
import { Star1 } from 'iconsax-react';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import { useAuthStore } from '@/stores/useAuthStore';

const HeroBanner = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  return (
    <div className='h-max pt-[140px] pb-4 md:pb-10'>
      <div className='w-full max-w-[1280px] px-6 md:px-10 mx-auto flex flex-col lg:flex-row gap-8'>
        <div className='z-20'>
          <div className='flex items-center gap-2 w-max'>
            <div className='bg-primary-dark flex items-center rounded-full text-white px-3 py-1'>
              <Star1 size='16' color='#FFAB00' variant='Bold' />
              4.8 Đánh giá
            </div>
            Từ học viên
          </div>
          <div className='lg:text-7xl text-5xl font-bold mt-4'>
            Khám Phá <br /> Lịch Sử
            <br />{' '}
            <div className='bg-neutral-50 w-max py-4 pr-4 rounded-2xl z-20'>
              Anh Hùng Việt
            </div>
          </div>
          <div className='mt-4'>
            Khám phá câu chuyện của những anh hùng dân tộc
            <br /> qua các khóa học trực tuyến chuyên sâu, sống động.
          </div>
          <div
            role='presentation'
            onClick={() => {
              if (!isAuthenticated) {
                router.push(ERouteTable.REGISTER);
              }
            }}
            className='bg-secondary-main cursor-pointer w-max px-3 py-1 rounded-full text-white mt-4'
          >
            Tham gia ngay hôm nay
          </div>
          <Image
            src='/images/home/user-rating.png'
            className='self-end'
            width={300}
            height={250}
            alt='Đọc sách'
          />
        </div>
        <div className='flex gap-8 lg:flex-row md:flex-row flex-col'>
          <Image
            src='/images/home/banner-center.png'
            className='lg:-ml-20'
            width={448}
            height={597}
            alt='Đọc sách'
          />
          <div className='flex flex-col w-full justify-between gap-4 items-center'>
            <div>
              Chúng tôi cung cấp các khóa học <br /> lịch sử trực tuyến chuyên
              sâu và
              <br /> sống động, giúp bạn khám phá câu
              <br /> chuyện về những anh hùng đã làm
              <br /> nên hồn cốt Việt Nam.
            </div>
            <Image
              src='/images/home/banner-right.png'
              className='rounded-2xl w-full'
              width={300}
              height={403}
              alt='Đọc sách'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
