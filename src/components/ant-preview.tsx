import { Image } from 'antd';
import { useEffect, useState } from 'react';

interface PreviewReportProps {
  previewImages: string[];
  visible: boolean;
  previewIndex: number;
  onChange: (visible: boolean, current: number) => void;
}

const AntPreviewReport = (props: PreviewReportProps) => {
  const { previewImages, visible, previewIndex, onChange } = props;
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);

  useEffect(() => {
    setCurrentPreviewIndex(previewIndex);
  }, [previewIndex]);

  const preChange = (current: number) => {
    setCurrentPreviewIndex(current);
  };

  const visibleChange = (v: boolean, preValue: boolean, current: number) => {
    onChange(v, current);
    if (!v) {
      setCurrentPreviewIndex(0);
    }
  };

  return (
    <Image.PreviewGroup
      preview={{
        visible,
        current: currentPreviewIndex,
        onVisibleChange: (v, preValue, current) => visibleChange(v, preValue, current),
        onChange: (v) => preChange(v),
      }}
      items={previewImages}>
      {previewImages.map((img) => (
        <Image src={img} key={img} />
      ))}
    </Image.PreviewGroup>
  );
};

export default AntPreviewReport;
