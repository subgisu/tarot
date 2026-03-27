/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Check, Star } from 'lucide-react';

const colors = {
  dark: 'bg-[#3a3f38]',
  light: 'bg-[#f9f9f7]',
  textDark: 'text-[#2d312b]',
  textLight: 'text-[#f9f9f7]',
  accent: 'text-[#c2a878]',
};

export default function App() {
  return (
    <div className={`min-h-screen font-sans ${colors.textDark} ${colors.light}`}>
      {/* Header */}
      <header className={`fixed w-full top-0 z-50 ${colors.dark} ${colors.textLight} border-b border-white/10`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-serif text-xl font-bold tracking-wider">Insight Tarot</div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-[#c2a878] transition-colors">클래스 소개</a>
            <a href="#features" className="hover:text-[#c2a878] transition-colors">수강 혜택</a>
            <a href="#curriculum" className="hover:text-[#c2a878] transition-colors">커리큘럼</a>
          </nav>
          <button className="bg-white text-[#3a3f38] px-5 py-2 text-sm font-bold rounded-full hover:bg-gray-100 transition-colors">
            수강 문의하기
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${colors.dark} ${colors.textLight} pt-32 pb-24 text-center relative overflow-hidden`}>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Star className="w-8 h-8 mx-auto mb-8 text-[#c2a878]" />
          <h1 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
            Tarot coaching is different.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            타로 코칭은 다릅니다. 내면의 목소리를 듣고,<br className="hidden md:block" />
            새로운 관점으로 삶을 조망하는 전문성을 증명합니다.<br className="hidden md:block" />
            성공적인 코칭 비즈니스를 같이 만들 수 있습니다.
          </p>
          <button className="bg-white text-[#3a3f38] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            수강 문의하기
          </button>
        </div>
      </section>

      {/* Brand Section */}
      <section id="about" className="py-24 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <p className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-2">About Class</p>
          <h2 className="text-4xl font-serif mb-6">새로운 시각을 여는 특별한 시작</h2>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto leading-relaxed">
            단순한 점술이 아닌, 심도 깊은 상담과 코칭의 도구로서 타로를 배웁니다.<br />
            차원이 다른 공감력과 통찰력으로 전문성을 증명합니다.<br />
            성공적인 타로 코칭 비즈니스를 같이 만들 수 있습니다.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb046eb9?auto=format&fit=crop&q=80&w=600" alt="Coaching 1" className="w-full h-64 object-cover rounded-lg" />
            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600" alt="Coaching 2" className="w-full h-64 object-cover rounded-lg mt-8" />
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Coaching 3" className="w-full h-64 object-cover rounded-lg" />
            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600" alt="Coaching 4" className="w-full h-64 object-cover rounded-lg mt-8" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`${colors.dark} ${colors.textLight} py-24`}>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" alt="Feature" className="w-full h-[600px] object-cover rounded-xl" />
          </div>
          <div>
            <h2 className="text-4xl font-serif mb-12 leading-tight">
              타로 코칭 클래스를<br />선택해야 하는 3가지 이유
            </h2>
            <button className="border border-white/30 rounded-full px-6 py-2 text-sm flex items-center gap-2 mb-12 hover:bg-white/10 transition-colors">
              커리큘럼 소개서 다운로드 <Download className="w-4 h-4" />
            </button>

            <div className="space-y-12">
              {[
                {
                  step: '01',
                  title: '체계적인 심리 코칭 커리큘럼',
                  desc: '타로의 상징을 심리학적 관점에서 해석하는 노하우를 알려드립니다. 단순한 키워드 암기가 아닌, 내담자의 마음을 열고 깊은 통찰을 이끌어내는 전문적인 상담 기법을 배웁니다.'
                },
                {
                  step: '02',
                  title: '실전 중심의 리딩 시스템',
                  desc: '이론에만 머물지 않고 실제 상담 현장에서 바로 적용할 수 있는 실전 리딩 시스템을 제공합니다. 다양한 사례 분석과 모의 상담을 통해 실전 감각을 극대화합니다.'
                },
                {
                  step: '03',
                  title: '지속적인 성장 지원 혜택',
                  desc: '클래스 수료 후에도 지속적인 성장을 위한 멘토링과 커뮤니티를 지원합니다. 전문 코치로서 성공적인 비즈니스를 시작할 수 있도록 필요한 정보와 자원을 제공합니다.'
                }
              ].map((feature, idx) => (
                <div key={idx}>
                  <p className="text-[#c2a878] text-sm font-bold mb-2">special feature {feature.step}.</p>
                  <h3 className="text-2xl font-medium mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Status Section */}
      <section className="py-24 relative bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=2000")'}}>
        <div className="absolute inset-0 bg-[#3a3f38]/90"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <p className="text-sm font-bold tracking-widest text-gray-300 uppercase mb-2">Class Status</p>
          <h2 className="text-4xl font-serif text-white mb-16">활발한 수강 현황</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: '누적 수강생 수', value: '1,250명' },
              { label: '수강생 만족도', value: '98.5%' },
              { label: '배출된 전문 코치', value: '342명' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-10 rounded-xl text-left shadow-xl">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-5 h-5 text-[#3a3f38]" />
                </div>
                <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-[#3a3f38]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <p className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-2">Class Reviews</p>
          <h2 className="text-4xl font-serif mb-6">함께 성장하는 수강생 후기</h2>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto leading-relaxed">
            타로 코칭 클래스를 통해 새로운 커리어를 시작하고 성장하는 수강생들의 이야기입니다.<br />
            시작부터 끝까지 체계적인 시스템을 통해 높은 만족도를 보이고 있습니다.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600', text: '상담의 깊이가 달라졌어요.' },
              { img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600', text: '새로운 시각을 얻었습니다.' },
              { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600', text: '전문 코치로 독립했습니다.' },
              { img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600', text: '체계적인 커리큘럼이 최고예요.' }
            ].map((review, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-lg aspect-[3/4]">
                <img src={review.img} alt="Review" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <p className="text-white font-medium text-left">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className={`${colors.dark} ${colors.textLight} py-24`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <p className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-2">Curriculum Overview</p>
          <h2 className="text-4xl font-serif mb-16">클래스 커리큘럼</h2>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            {[
              { title: 'Module 1. 타로의 이해', desc: '타로의 역사와 구조, 메이저/마이너 아르카나의 상징적 의미를 심리학적 관점에서 이해합니다.', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400' },
              { title: 'Module 2. 리딩의 기술', desc: '직관과 논리를 결합한 리딩 방법론, 다양한 배열법(Spread)의 원리와 실전 적용법을 익힙니다.', img: 'https://images.unsplash.com/photo-1513258496099-48162020ac31?auto=format&fit=crop&q=80&w=400' },
              { title: 'Module 3. 심리 코칭 접목', desc: '내담자의 심리 상태를 파악하고, 타로를 매개로 깊은 공감과 해결책을 이끌어내는 대화법을 배웁니다.', img: 'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&q=80&w=400' },
              { title: 'Module 4. 실전 상담 마스터', desc: '실제 사례 분석, 모의 상담 실습, 윤리 가이드라인 및 전문 코치로서의 브랜딩 전략을 수립합니다.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400' }
            ].map((mod, idx) => (
              <div key={idx} className="bg-white/5 rounded-xl p-6 flex gap-6 items-center border border-white/10 hover:bg-white/10 transition-colors">
                <img src={mod.img} alt={mod.title} className="w-24 h-24 object-cover rounded-lg" />
                <div>
                  <h3 className="text-xl font-medium mb-2">{mod.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <p className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-2">Class Information</p>
          <h2 className="text-4xl font-serif mb-12">편리하고 안정적인<br />성장 여정을 시작하세요!</h2>
          
          <div className="bg-gray-50 py-6 px-8 rounded-full inline-block mb-16">
            <p className="text-gray-600 font-medium">
              <span className="font-bold text-[#3a3f38]">Insight Tarot 코칭 프로세스</span>
              <span className="mx-4 text-gray-300">|</span>
              기초부터 실전까지 약 <span className="font-bold text-[#3a3f38]">8~12주</span>가 소요됩니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-x-12 gap-y-16 text-left">
            {[
              { step: '01', title: '기초 이론 마스터', desc: '타로의 기본 상징과 심리학적 의미를 완벽하게 이해하고 암기하는 단계입니다.' },
              { step: '02', title: '키워드 확장 훈련', desc: '기본 키워드를 다양한 상황과 맥락에 맞게 유연하게 확장하고 해석하는 훈련을 합니다.' },
              { step: '03', title: '배열법(Spread) 실습', desc: '질문의 목적에 맞는 다양한 배열법을 익히고, 카드 간의 연결성을 읽어내는 연습을 합니다.' },
              { step: '04', title: '실전 모의 리딩', desc: '실제 내담자가 있다고 가정하고, 다양한 주제(연애, 진로, 인간관계 등)로 모의 리딩을 진행합니다.' },
              { step: '05', title: '심리 코칭 스킬 적용', desc: '리딩 결과를 바탕으로 내담자에게 공감하고 긍정적인 방향을 제시하는 코칭 대화법을 훈련합니다.' },
              { step: '06', title: '수료 및 비즈니스 멘토링', desc: '모든 과정을 수료한 후, 실제 코칭 비즈니스를 시작하기 위한 브랜딩 및 마케팅 멘토링을 제공합니다.' }
            ].map((process, idx) => (
              <div key={idx} className="relative">
                <p className="text-[#c2a878] text-sm font-bold mb-3">step {process.step}.</p>
                <h3 className="text-xl font-medium mb-3">{process.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{process.desc}</p>
                {idx < 5 && <div className="hidden md:block absolute top-8 -right-6 w-12 h-[1px] bg-gray-200"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section className={`${colors.dark} ${colors.textLight} py-24 text-center`}>
        <div className="max-w-6xl mx-auto px-6">
          <Star className="w-6 h-6 mx-auto mb-4 text-[#c2a878]" />
          <h2 className="text-4xl font-serif mb-16">클래스 수강 형태</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: 'VOD 온라인 클래스',
                desc: '시간과 장소에 구애받지 않고 자유롭게 학습하고 싶은 분들을 위한 VOD 과정',
                features: ['무제한 반복 수강 가능', '교재 및 워크북 PDF 제공', '온라인 Q&A 게시판 이용', '수료증 발급']
              },
              {
                type: '1:1 밀착 코칭',
                desc: '개인의 학습 속도와 목표에 맞춘 맞춤형 집중 코칭이 필요한 분들을 위한 과정',
                features: ['주 1회 1:1 라이브 화상 코칭', '개인별 맞춤 피드백 제공', '실전 모의 상담 집중 훈련', '비즈니스 셋업 밀착 지원'],
                highlight: true
              },
              {
                type: '그룹 라이브 클래스',
                desc: '동기들과 함께 소통하며 실시간으로 생생하게 배우고 싶은 분들을 위한 과정',
                features: ['주 1회 실시간 그룹 화상 강의', '수강생 간 상호 실습 진행', '실시간 질의응답', '기수별 커뮤니티 네트워킹']
              }
            ].map((type, idx) => (
              <div key={idx} className={`bg-white text-[#3a3f38] rounded-xl p-10 text-left relative ${type.highlight ? 'ring-4 ring-[#c2a878] transform md:-translate-y-4' : ''}`}>
                {type.highlight && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#c2a878] text-white px-4 py-1 rounded-full text-xs font-bold">BEST CHOICE</div>}
                <h3 className="text-2xl font-bold mb-4">{type.type}</h3>
                <p className="text-gray-500 text-sm mb-8 h-10">{type.desc}</p>
                <div className="w-full h-[1px] bg-gray-100 mb-8"></div>
                <ul className="space-y-4">
                  {type.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-[#c2a878] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-[#f9f9f7]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <div className="font-serif text-4xl font-bold tracking-wider mb-8 text-[#3a3f38]">Insight Tarot</div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4">수강 상담 예약 안내</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                참여 완료 시, 입력하신 번호로 확인 연락드립니다.<br />
                기타 문의사항이 있으시다면 02-1234-5678로 문의 바랍니다.
              </p>
            </div>
          </div>
          
          <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">상담일 <span className="text-red-500">*</span></label>
                <input type="date" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">성함 <span className="text-red-500">*</span></label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">연락처 <span className="text-red-500">*</span></label>
                <div className="flex gap-2">
                  <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]" placeholder="010" />
                  <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]" />
                  <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">희망 클래스 형태 <span className="text-red-500">*</span></label>
                <select className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c2a878]">
                  <option>선택해주세요</option>
                  <option>VOD 온라인 클래스</option>
                  <option>1:1 밀착 코칭</option>
                  <option>그룹 라이브 클래스</option>
                </select>
              </div>
              <button type="button" className="w-full bg-[#3a3f38] text-white py-4 rounded-lg font-bold hover:bg-[#2d312b] transition-colors mt-8">
                작성완료
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1c19] text-gray-400 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-white font-bold mb-4">Email</h4>
            <p>insight.tarot@admin.com</p>
            <p className="mt-4">대표자명: 서울 타로코칭 | 사업자번호: 123-45-6789</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Instagram</h4>
            <p>@insight.tarot_studio</p>
          </div>
          <div className="md:text-right">
            <p>insight tarot ©2024</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/10">
          <div className="font-serif text-2xl font-bold text-white tracking-wider">Insight Tarot</div>
        </div>
      </footer>
    </div>
  );
}

