import React, { useRef, useEffect } from 'react';
import Editor from '@toast-ui/editor';

const MarkdownEditor = ({ onContentChange }) => {
  const container = useRef(null);
  const callback = useRef(onContentChange);
  useEffect(() => {
    callback.current = onContentChange;
  }, [onContentChange]);
  useEffect(() => {
    const editor = new Editor({
      el: container.current,
      hideModeSwitch: true,
      usageStatistics: false,
    });
    editor.addHook('change', () => callback.current(editor.getMarkdown()));
    return () => editor.destroy();
  }, []);
  return <div ref={container} />;
};

export default MarkdownEditor;
