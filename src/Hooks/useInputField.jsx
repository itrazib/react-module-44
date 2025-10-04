import { useState } from "react";

const useInputField = (defaultValue) => {
   const [fieldValue, setFieldValue] = useState(defaultValue)

   const handleChange = e => {
    setFieldValue(e.target.value)
   }
   return [fieldValue, handleChange]
}
export default useInputField;