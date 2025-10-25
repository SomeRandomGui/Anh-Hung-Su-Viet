import './index.css';
import { Input } from '@/components/ui/input';
import React from 'react';
import { ArrowRight } from 'iconsax-react';
import Image from 'next/image';

export default function SessionContact() {
  return (
    <div className='bg-primary-lighter px-6 md:px-10 h-max py-32 mt-8 md:mt-20 w-full'>
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-center gap-6 items-center">
        <div>
          <div className='bg-primary-light px-4 rounded-full w-max mb-3'>
            Học mà chơi, chơi mà học
          </div>
          <div className='md:text-5xl text-3xl font-extrabold leading-12'>
            Lịch sử đầy hứng thú!
          </div>
          <div className='mt-4'>
            Chúng tôi tin rằng cách tốt nhất để yêu lịch sử là trải nghiệm nó. Các
            hoạt động tương <br /> tác giúp bé vừa học, vừa vui.
          </div>
          <div className='flex flex-col md:flex-row gap-4 mt-8'>
            <div>
              <div className='text-5xl font-bold'>12K+</div>
              <div className='text-secondary-main mt-2 font-semibold'>
                Học viên <br />
                tham gia
              </div>
            </div>
            <div>
              Tại Anh Hùng sử Việt, lịch sử không chỉ được truyền tải qua sách vở{' '}
              <br />
              mà còn qua những trò chơi nhập vai, hoạt động thủ công sáng tạo, và{' '}
              <br />
              các dự án nhóm thú vị. Trẻ em sẽ được hóa thân thành các anh hùng,{' '}
              <br />
              cùng nhau giải mã những bí ẩn lịch sử, từ đó kiến thức sẽ tự nhiên{' '}
              <br />
              đi vào tâm trí một cách nhẹ nhàng và hiệu quả nhất.
            </div>
          </div>
        </div>
        <Image
          src='/images/home/banner-overview.png'
          className='rounded-2xl w-full md:w-[300px]'
          width={300}
          height={403}
          alt='Đọc sách'
        />
      </div>
    </div>
  );
}
