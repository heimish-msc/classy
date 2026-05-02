import { useState } from 'react';
import img23X1 from "../../imports/Desktop1-1/4df93db4eecd269473b3a78352abe3f0dcb8c3fa.png";
import img83X1 from "../../imports/Desktop1-1/bea9bcb3fa5a1190baa7222e96efc0486df5fc79.png";
import img73X1 from "../../imports/Desktop1-1/98f5e29d641d558f9f3fab7dcd248684e7eb15a0.png";
import img63X1 from "../../imports/Desktop1-1/0d9e81de60cd3b412025221df60d307c7756fef5.png";
import img33X1 from "../../imports/Desktop1-1/09395b0ed8d3f327409fda43058a4580547bea2c.png";
import img43X1 from "../../imports/Desktop1-1/bdc2a84e650bddb0af790f703a8d2854b88f0980.png";
import logo1 from "../../imports/logo1.png";
import imgScreenshot from "../../imports/Desktop1-1/6acd1f7dfb92394d7cf0e6af78be16c968c77ef3.png";
import { Login } from './Login';
import { Signup } from './Signup';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [isSignup, setIsSignup] = useState(false);

  const handleLogin = (email: string, password: string) => {
    onLogin(email, password);
  };

  const handleSignup = (email: string, password: string, name: string) => {
    alert(`회원가입 완료! 이름: ${name}, 이메일: ${email}`);
    setIsSignup(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-auto bg-white">
      <div className="relative mx-auto min-h-[902px] min-w-[1280px]">
        <div className="absolute left-[-1px] top-[2px] h-[902px] w-[calc(100%+2px)] max-w-none">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover object-top"
            src={img23X1}
          />
        </div>

        <div className="absolute left-[434px] top-[53px] z-20 h-[54px] w-[188px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img83X1} />
        </div>

        <div className="absolute left-[622px] top-[53px] z-20 h-[54px] w-[187px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img73X1} />
        </div>

        <div className="absolute left-[247px] top-[53px] z-20 h-[54px] w-[187px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img63X1} />
        </div>

        <div className="absolute left-[26px] top-[103px] z-[1] h-[769px] w-[calc(100%-52px)] max-w-[1388px] overflow-hidden rounded-[15px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img33X1} />
        </div>

        <div className="absolute left-[60px] top-[53px] z-20 h-[54px] w-[187px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img43X1} />
        </div>

        <div className="absolute left-[67px] top-[-3px] z-40 size-[166px]" data-name="logo1 1">
          <img alt="Classy" className="pointer-events-none size-full object-cover" src={logo1} />
        </div>

        <div className="pointer-events-none absolute left-[340.5px] top-[79.5px] z-20 flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] leading-[0] text-white not-italic">
          <p className="leading-[normal]">Students</p>
        </div>

        <div className="pointer-events-none absolute left-[527.5px] top-[79.5px] z-20 flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] leading-[0] text-white not-italic">
          <p className="leading-[normal]">Class Report</p>
        </div>

        <div className="pointer-events-none absolute left-[720.5px] top-[79.5px] z-20 flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] leading-[0] text-white not-italic">
          <p className="leading-[normal]">Marketing</p>
        </div>

        <div className="absolute left-[81px] top-[159px] z-10 box-border flex h-[658px] w-[calc(100%-162px)] max-w-[1280px] items-center justify-center overflow-hidden rounded-[15px] bg-[rgba(213,217,206,0.44)] px-4 py-4 md:justify-end md:px-8 md:py-6 lg:pr-12">
          {isSignup ? (
            <Signup onSignup={handleSignup} onSwitchToLogin={() => setIsSignup(false)} />
          ) : (
            <Login onLogin={handleLogin} onSwitchToSignup={() => setIsSignup(true)} />
          )}
        </div>

        <p className="absolute left-[150px] top-[220px] z-10 font-['Poppins:Medium',sans-serif] text-[20px] leading-[normal] not-italic text-[rgba(0,0,0,0.4)]">
          환영합니다 👋🏻
        </p>

        <div className="absolute left-[150px] top-[261px] z-10 font-['Poppins:Medium',sans-serif] text-[32px] leading-[0] not-italic text-black">
          <p className="mb-0 leading-[40px]">클래스 운영, 더 쉽게</p>
          <p className="leading-[40px]">Classy와 함께하세요</p>
        </div>

        <div className="absolute left-[153px] top-[360px] z-10 font-['Poppins:Medium',sans-serif] text-[16px] leading-[0] not-italic text-[rgba(0,0,0,0.4)]">
          <p className="mb-0 leading-[normal]">학생 관리부터 수업 리포트, 마케팅까지</p>
          <p className="leading-[normal]">클래시가 선생님의 시간을 아껴드립니다.</p>
        </div>

        <div className="absolute left-[150px] top-[436px] z-10 h-[343px] w-[345px]">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgScreenshot} />
        </div>
      </div>
    </div>
  );
}
