import React from 'react';
import reactDom from 'react-dom';

type Props = {
  children: React.ReactNode;
};

export default function ModalPortal({ children }: Props) {
  // 브라우저 환경일때만 적용할 예정, SSR이 가능하기 때문에 서버에서는 렌더링을 하지 않기 위함.
  if (typeof window === 'undefined') {
    return null;
  }

  const node = document.getElementById('portal') as Element;

  return reactDom.createPortal(children, node);
}
