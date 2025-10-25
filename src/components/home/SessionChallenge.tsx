'use client';

import CardChallenge from '@/components/home/component-home/CardChallenge';
import {
  CardChallenge1,
  CardChallenge2,
  CardChallenge3,
  CardChallenge4,
} from '@/constants/images';
import './index.css';
import { useRouter } from 'next/navigation';
import { ERouteTable } from '@/constants/route';
import Image from 'next/image';

const listChallenge = [
  {
    image: CardChallenge1,
    title: (
      <div>
        CÂU HỎI VUI <br /> LỊCH SỬ
      </div>
    ),
    description: 'Trả lời nhanh, đúng ngay!',
    tag: 'Câu hỏi',
    route: ERouteTable.CHALLENGE_QUIZ,
  },
  {
    image: CardChallenge2,
    title: (
      <div>
        SẮP XẾP <br /> DÒNG THỜI GIAN
      </div>
    ),
    description: 'Kéo thả sự kiện, xếp đúng thứ tự.',
    tag: 'Sắp xếp',
    route: ERouteTable.CHALLENGE_TIMELINE,
  },
  {
    image: CardChallenge3,
    title: (
      <div>
        GHÉP HÌNH <br /> ANH HÙNG
      </div>
    ),
    description: 'Ghép hình nhân vật',
    tag: 'Ghép hình',
    route: ERouteTable.CHALLENGE_PUZZLE,
  },
  {
    image: CardChallenge4,
    title: (
      <div>
        ĐIỀN KHUYẾT <br /> CÂU CHUYỆN
      </div>
    ),
    description: 'Điền từ đúng, hoàn thành câu chuyện.',
    tag: 'Điền từ',
    route: ERouteTable.CHALLENGE_FILL_STORY,
  },
];

export default function SessionChallenge() {
  const router = useRouter();

  return (
    <div className='w-full pb-4 md:pb-10 px-4 sm:px-6 lg:px-8 xl:px-20 mt-16 sm:mt-24 lg:mt-32'>
      <div className='max-w-[1200px] mx-auto'>
        <div className='font-semibold flex w-full text-[#212B36]'>
          <div className='bg-primary-light px-3 py-1 rounded-full'>
            Thử thách
          </div>
        </div>
        <div className='text-3xl my-3 font-bold'>Thử thách lịch sử</div>
        <div className='mt-1 mb-6'>
          Kiểm tra kiến thức, rinh ngay điểm cao!{' '}
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8'>
          {listChallenge.map((card, index) => (
            <div
              role="presentation"
              onClick={() => router.push(card.route)}
              key={index}
              className='rounded-3xl cursor-pointer w-full bg-primary-lighter'
            >
              <Image
                alt='Challenge Image'
                src={card.image}
                className='rounded-3xl'
              />
              <div className='p-4'>
                <div className='text-2xl font-semibold my-2'>{card.title}</div>

                <div className='text-sm sm:text-base leading-relaxed text-secondary sm:text-left'>
                  {card.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
