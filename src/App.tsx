import { useState } from 'react'
import { images } from './images'
import './App.css'
import { Select } from 'antd';
import AntPreviewReport from './components/ant-preview';
import { PhotoSlider } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

import Lightbox from 'react-spring-lightbox';
import YeLightBox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

function App() {
  // 图片预览库名列表
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentLib, setCurrentLib] = useState('antd');

  const handImageClick = (index: number) => {
    setVisible(true);
    setCurrentIndex(index);
  }

  const handleChange = (value: string) => { 
    console.log(`selected ${value}`);
    setVisible(false);
    setCurrentLib(value);
  }

  const onVisibleChange = (v: boolean) => {
    setVisible(v);
  };

  // 图片预览切换处理
  const handlePreviewImageChange = async (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className='container'>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
      <div>
        <span style={{color: '#333'}}>当前选择的图片预览库为：</span>
        <Select
          defaultValue="antd"
          style={{ width: 180 }}
          onChange={handleChange}
          options={[
            { value: 'react-spring-lightbox', label: 'react-spring-lightbox' },
            { value: 'Yet Another React Lightbox', label: 'Yet Another React Lightbox' },
            { value: 'react-photo-view', label: 'react-photo-view' },
            { value: 'antd', label: 'antd' },
          ]}
        />
      </div>
      <h2 style={{color: '#333'}}>当前使用图片预览库为：{currentLib}</h2>
      </div>
      <div className='image-list'>
        {images.map((image, index) => (
          <div className='image-box' onClick={() => handImageClick(index)}>
            <img key={image.id} className='preview-img' src={image.src} alt={`Image ${image.id}`} />
          </div>  
        ))}
      </div>
      { visible && currentLib === 'antd' && (
            <AntPreviewReport
              visible={visible}
              previewIndex={currentIndex}
              onChange={onVisibleChange}
              previewImages={images.map(img => img.src)}
            />
      )}
      {
        visible && currentLib === 'react-photo-view' && (
          <PhotoSlider
            images={images.map((item, index) => ({
              src: item.src, key: item.src + index,
            }))}
            visible={visible}
            onClose={() => {
              setVisible(false);
            }}
            index={currentIndex}
            onIndexChange={(index: number) => handlePreviewImageChange(index)}
            photoClassName='previewPhoto'
            maskClassName='mask'
            className='photoSliderStyle'
          />
        )
      }
      {
        visible && currentLib === 'react-spring-lightbox' && (
          <Lightbox
            images={images.map(img => ({ src: img.src, alt: img.id }))}
            isOpen={visible}
            currentIndex={currentIndex}
            onPrev={() => handlePreviewImageChange((currentIndex + images.length - 1) % images.length)}
            onNext={() => handlePreviewImageChange((currentIndex + 1) % images.length)}
            onClose={() => setVisible(false)}
            // enableZoom={false}
            // animationDuration={200}
            // pageTransitionDuration={200}
            // springConfig={{ stiffness: 300, damping: 30 }}
            // renderHeader={() => <div style={{color: '#333'}}>Header</div>}
            // renderFooter={() => <div style={{color: '#333'}}>Footer</div>}
            renderPrevButton={() => <button style={{color: '#fff', zIndex: 1000}} onClick={() => handlePreviewImageChange((currentIndex + images.length - 1) % images.length)}>Prev</button>}
            renderNextButton={() => <button style={{color: '#fff', zIndex: 1000}} onClick={() => handlePreviewImageChange((currentIndex + 1) % images.length)}>Next</button>}
            // renderImageOverlay={() => <div style={{color: '#fff'}}>Overlay</div>}
          />
        )
      }
      {
        visible && currentLib === 'Yet Another React Lightbox' && (
          <YeLightBox
            open={visible}
            close={() => setVisible(false)}
            slides={images.map(img => ({ src: img.src }))}
            index={currentIndex}
            plugins={[Captions, Fullscreen, Slideshow, Zoom, Counter]} // 插件功能
            counter={{ container: { style: { top: "unset", bottom: 0 } } }}
            zoom={{ scrollToZoom: true, maxZoomPixelRatio: 3, wheelZoomDistanceFactor: 2 }} // 放大缩小配置项
          />
        )
      }
    </div>
  )
}

export default App
