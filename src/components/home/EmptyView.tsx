interface EmptyViewProps {
  message?: string;
  minHeight?: string;
}

function EmptyView({
  message = '등록된 정보가 없습니다',
  minHeight = '200px'
}: EmptyViewProps) {
  return (
    <div
      className="empty-view"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight,
        width: '100%',
        backgroundColor: '#FAFAFA',
        borderRadius: '12px',
        border: '1px dashed #e0e0e0',
      }}
    >
      <p
        className="empty-text"
        style={{
          fontFamily: 'Pretendard',
          fontSize: '14px',
          fontWeight: 500,
          color: '#a9a9a9',
          textAlign: 'center',
          lineHeight: 1.5,
        }}
      >
        {message}
      </p>
    </div>
  );
}

export default EmptyView;
