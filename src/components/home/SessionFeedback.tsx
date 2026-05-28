'use client';

import CardFeedback from '@/components/home/component-home/CardFeedback';
import { useState } from 'react';
import { Review } from '@/modules/courses/domain/types';

// Mock reviews for three students (used instead of API)
export const mockFeedback = [
  {
    id: '1',
    user_id: 'u1',
    product_id: 'p1',
    rating: 5,
    comment:
      'Em cứ nghĩ môn sử rất chán, nhưng học ở đây vui lắm ạ! Em được xem video hoạt hình về Hai Bà Trưng và được làm mô hình thuyền chiến. Lịch sử không phải để học thuộc, mà là để khám phá! Em rất thích.',
    status: true,
    created_at: new Date().toISOString(),
    user: {
      id: 'u1',
      fullName: 'Nguyễn An Khang',
      avatar: '/images/User1.png',
    },
    product: {
      id: 'p1',
      title: 'Lịch sử cơ bản',
      thumbnail: '',
      slug: 'lich-su-co-ban',
    },
  },
  {
    id: '2',
    user_id: 'u2',
    product_id: 'p1',
    rating: 5,
    comment:
      'Trước đây, em chỉ biết các nhân vật lịch sử qua sách giáo khoa, nhưng khóa học này đã thay đổi hoàn toàn suy nghĩ của em. Em hiểu hơn về bối cảnh, tư tưởng của từng vị anh hùng. Cách giảng dạy ở đây rất logic và có chiều sâu.',
    status: true,
    created_at: new Date().toISOString(),
    user: {
      id: 'u2',
      fullName: 'Lê Thị Hà My',
      avatar: '/images/User2.png',
    },
    product: {
      id: 'p1',
      title: 'Lịch sử nâng cao',
      thumbnail: '',
      slug: 'lich-su-nang-cao',
    },
  },
  {
    id: '3',
    user_id: 'u3',
    product_id: 'p1',
    rating: 5,
    comment:
      'Em là một người rất thích sáng tạo. Học lịch sử ở đây không hề gò bó. Em được hóa thân thành các anh hùng, được tham gia các trò chơi và thậm chí còn được tự tay làm các dự án nhỏ đầy thú vị.',
    status: true,
    created_at: new Date().toISOString(),
    user: {
      id: 'u3',
      fullName: 'Trần Hoàng Nam',
      avatar: '/images/User3.png',
    },
    product: {
      id: 'p1',
      title: 'Lịch sử tương tác',
      thumbnail: '',
      slug: 'lich-su-tuong-tac',
    },
  },
] as unknown as Review[];

export default function SessionFeedback() {
  const [feedback] = useState<Review[]>(mockFeedback);

  return (
    <div className='flex flex-col pt-28 items-center'>
      <div className='max-w-[1200px] mx-auto'>
        <div className='text-[#212B36] w-full flex justify-center text-center'>
          <div className='bg-primary-light w-max px-3 py-1 rounded-full'>
            Nhận xét và đánh giá
          </div>
        </div>
        <div className='text-center font-semibold text-3xl mt-2'>
          Học viên nói gì về chúng tôi
        </div>
        <div className='text-center font-normal mt-2'>
          Lắng nghe những chia sẻ chân thực từ học viên và phụ huynh.
        </div>
        <div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
          {feedback &&
            feedback.length > 0 &&
            feedback.slice(0, 3).map(it => (
              <div key={it.id} className='w-full'>
                <CardFeedback feedback={it} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
