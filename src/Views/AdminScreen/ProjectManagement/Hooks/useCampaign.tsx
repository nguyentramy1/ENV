import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { apiResponse, Department } from "../../../../AxiosConfig/DataType";

const useDepartment = () => {
  const [department, setDepartment] = useState(""); // Khởi tạo state cho department
  const [userDepartmentName, setUserDepartmentName] = useState("");
  const [userDepartmentId, setUserDepartmentId] = useState("");

  const fetchingDepartmentManage = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    try {
      const getDepartment =
        (await apiService.getManageDepartment()) as unknown as apiResponse<Department>;
      const result = getDepartment.data;
      setDepartment(result.departmentName);
      setUserDepartmentName(result.departmentName);
      setUserDepartmentId(result.departmentId.toString());

    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchingDepartmentManage();
  }, []);
  return {
    department,
    userDepartmentName,
    userDepartmentId,
  };
};
export default useDepartment;
