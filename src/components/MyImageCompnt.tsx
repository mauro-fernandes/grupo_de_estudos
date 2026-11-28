import Image from "next/image";

const MyImageCompnt = () => {
  return (
    <div>
      <Image src="/todo.webp" alt="" width="500" height={300} priority={true} />
    </div>
  );
};

export default MyImageCompnt;
