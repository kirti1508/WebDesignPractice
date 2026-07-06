import Leftside from '@/components/navbar/leftside';
import { Stack } from 'expo-router';
import '../../global.css';
import Header from '../components/navbar/header';

export default function RootLayout() {
  return (
    <>
      <div className='h-screen overflow-hidden bg-gray-100'>
        <Header />
        <div className='bg-gray-100 text-xs shadow-sm'>
          <div className="bg-white flex items-center mx-auto w-full max-w-[1440px]">
            <div className="flex text-xs lg:w-[30%] items-center lg:px-1 border-x-[2px] border-gray-200">
              <aside className="hidden lg:flex flex-col w-full overflow-y-auto h-screen lg:px-2" >
                <Leftside />
              </aside>
            </div>
            <div className="py-4 w-full lg:w-[70%] overflow-y-auto h-screen px-2 lg:px-5">
              <Stack screenOptions={{ headerShown: false, }} />
            </div>
          </div>
        </div>
      </div>
    </>);
}