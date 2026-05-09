import { useState } from "react";

const useInputValidation = (initialValue) => {
  const [value, setValue] = useState(initialValue);

  const onChange = (e) => {
    setValue(e.target.value);
  };

  const validateInput = () => {
    return value.search(/\d/) >= 0;
  };
  return { value, onChange, validateInput };
};

export default useInputValidation;
