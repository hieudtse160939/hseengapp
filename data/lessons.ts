
import { Topic } from '../types';

export const lessons: Topic[] = [
  {
    id: 'travel',
    title: 'Travel',
    description: 'Learn vocabulary related to traveling, airports, and accommodation.',
    icon: '✈️',
    vocabulary: [
      { word: 'Passport', meaning: 'Hộ chiếu', pronunciation: '/ˈpɑːspɔːt/', example: 'You need a passport to travel abroad.' },
      { word: 'Ticket', meaning: 'Vé', pronunciation: '/ˈtɪkɪt/', example: 'I bought a plane ticket to New York.' },
      { word: 'Luggage', meaning: 'Hành lý', pronunciation: '/ˈlʌɡɪdʒ/', example: 'My luggage was too heavy.' },
      { word: 'Destination', meaning: 'Điểm đến', pronunciation: '/ˌdestɪˈneɪʃn/', example: 'Our final destination is Paris.' },
      { word: 'Reservation', meaning: 'Đặt chỗ', pronunciation: '/ˌrezəˈveɪʃn/', example: 'I made a hotel reservation online.' },
    ],
    listening: [
        { id: 'l1', sentence: 'Where is the check-in counter?'},
        { id: 'l2', sentence: 'My flight has been delayed.'},
        { id: 'l3', sentence: 'I would like to book a room with a sea view.'}
    ],
    pronunciation: [
        'Can you show me the way to the gate?',
        'I have a connecting flight in two hours.',
    ],
    quiz: [
      { id: 'q1', type: 'multiple-choice', question: 'What do you need to show at immigration?', options: ['Ticket', 'Passport', 'Luggage'], answer: 'Passport' },
      { id: 'q2', type: 'fill-in-the-blank', question: 'I need to ___ a car for my trip.', answer: ['rent', 'book'] },
    ]
  },
  {
    id: 'food',
    title: 'Food & Dining',
    description: 'Vocabulary for restaurants, cooking, and different types of food.',
    icon: '🍔',
    vocabulary: [
      { word: 'Restaurant', meaning: 'Nhà hàng', pronunciation: '/ˈrestərɒnt/', example: 'We ate at a famous restaurant.' },
      { word: 'Menu', meaning: 'Thực đơn', pronunciation: '/ˈmenjuː/', example: 'Can I see the menu, please?' },
      { word: 'Delicious', meaning: 'Ngon', pronunciation: '/dɪˈlɪʃəs/', example: 'The cake was delicious.' },
      { word: 'Ingredient', meaning: 'Thành phần', pronunciation: '/ɪnˈɡriːdiənt/', example: 'What are the ingredients in this dish?' },
      { word: 'Recipe', meaning: 'Công thức', pronunciation: '/ˈresəpi/', example: 'She has a great recipe for pasta.' },
    ],
     listening: [
        { id: 'l1', sentence: 'A table for two, please.'},
        { id: 'l2', sentence: 'What do you recommend from the menu?'},
        { id: 'l3', sentence: 'Could we have the bill, please?'}
    ],
    pronunciation: [
        'This dish is a bit too spicy for me.',
        'I am allergic to peanuts.',
    ],
    quiz: [
      { id: 'q1', type: 'multiple-choice', question: 'A book of cooking instructions is called a ___', options: ['Menu', 'Recipe', 'Ingredient'], answer: 'Recipe' },
      { id: 'q2', type: 'fill-in-the-blank', question: 'I would like to make a ___ for 8 PM.', answer: ['reservation'] },
    ]
  },
   {
    id: 'technology',
    title: 'Technology',
    description: 'Essential terms for the digital age, from software to hardware.',
    icon: '💻',
    vocabulary: [
      { word: 'Computer', meaning: 'Máy tính', pronunciation: '/kəmˈpjuːtə/', example: 'My new computer is very fast.' },
      { word: 'Software', meaning: 'Phần mềm', pronunciation: '/ˈsɒftweə/', example: 'You need to install the software first.' },
      { word: 'Internet', meaning: 'Mạng Internet', pronunciation: '/ˈɪntənet/', example: 'The internet has changed the world.' },
      { word: 'Application', meaning: 'Ứng dụng', pronunciation: '/ˌæplɪˈkeɪʃn/', example: 'I downloaded a new application on my phone.' },
      { word: 'Database', meaning: 'Cơ sở dữ liệu', pronunciation: '/ˈdeɪtəbeɪs/', example: 'The company stores customer information in a database.' },
    ],
     listening: [
        { id: 'l1', sentence: 'Have you tried turning it off and on again?'},
        { id: 'l2', sentence: 'I need to update my antivirus software.'},
        { id: 'l3', sentence: 'The Wi-Fi password is on the back of the router.'}
    ],
    pronunciation: [
        'Could you help me connect to the wireless network?',
        'My laptop battery is running low.',
    ],
    quiz: [
      { id: 'q1', type: 'multiple-choice', question: 'Which of these is NOT hardware?', options: ['Mouse', 'Keyboard', 'Operating System'], answer: 'Operating System' },
      { id: 'q2', type: 'fill-in-the-blank', question: 'A program or piece of software designed for a particular purpose is an ___', answer: ['application'] },
    ]
  }
];
