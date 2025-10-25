import Image from 'next/image';
import { LIST_FOUNDATION } from '@/constants/about';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'iconsax-react';
import { About1, About2, About3 } from '@/constants/images';

export default function SessionAboutUs() {
  return (
    <div className='max-w-[1280px] mx-auto pt-10 md:pt-40 px-6 md:px-10 w-full flex flex-col gap-[120px]'>
      <div>
        <div className='w-full lg:w-1/2 flex flex-col justify-center'>
          <div className='text-[#212B36] bg-primary-light px-3 py-1 rounded-full w-fit font-semibold'>
            Thư viện khoảnh khắc
          </div>
          <div className='text-2xl leading-9 lg:text-3xl lg:leading-12 font-bold pb-2'>
            Tìm hiểu về nền tảng học tập Anh hùng sử việt
          </div>
          <div className='text-secondary'>
            <span className='font-semibold'>Anh hùng sử việt</span> là nền tảng
            học tập trực tuyến hiện đại, mang đến trải nghiệm giáo dục linh hoạt
            và hiệu quả cho học sinh ở mọi lứa tuổi. Với triết lý &#34;học mọi
            lúc, mọi nơi&#34;,
            <span className='font-semibold'> Anh hùng sử việt</span> nổi bật với
            những tính năng sau:
          </div>
        </div>
        <div className='flex flex-col lg:flex-row gap-6 mt-6'>
          <Image
            src='/images/about/img-5.jpg'
            width={676}
            height={400}
            alt='Đọc sách'
            className="rounded-2xl object-cover w-full md:w-[676px]"
          />
          <Image
            src='/images/about/img-1.jpg'
            width={500}
            height={400}
            alt='Đọc sách'
            className="rounded-2xl object-cover w-full md:w-[500px]"
          />
        </div>
        <div className='flex flex-col lg:flex-row gap-6 mt-6'>
          <Image
            src='/images/about/img-4.jpg'
            width={336}
            height={400}
            alt='Đọc sách'
            className="rounded-2xl object-cover w-full md:w-[336px]"
          />
          <Image
            src='/images/about/img-2.jpg'
            width={480}
            height={400}
            alt='Đọc sách'
            className="rounded-2xl object-cover w-full md:w-[480px]"
          />
          <Image
            src='/images/about/img-3.jpg'
            width={336}
            height={400}
            alt='Đọc sách'
            className="rounded-2xl object-cover w-full md:w-[336px]"
          />
        </div>
      </div>
    </div>
  );
}
