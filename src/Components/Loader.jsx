import { BallTriangle } from "react-loader-spinner";

export default function Loader() {
  return (
    <div className="flex justify-center font-[Poppins]">
      <BallTriangle
        height={100}
        width={100}
        radius={5}
        color="#2563eb" // blue-main
        secondaryColor="#ffd700" // gold-main
        ariaLabel="ball-triangle-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />
    </div>
  );
}
