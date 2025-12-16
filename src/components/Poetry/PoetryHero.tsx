import React from "react";
import Img1 from "@/../public/images/poetry/1.jpg";
import Img2 from "@/../public/images/poetry/2.jpg";
import Img3 from "@/../public/images/poetry/8.jpg";
import Img4 from "@/../public/images/poetry/4.jpg";
import Img5 from "@/../public/images/poetry/5.jpg";
import Img6 from "@/../public/images/poetry/6.png";
import Img7 from "@/../public/images/poetry/7.jpg";
import Img8 from "@/../public/images/poetry/3.jpg";
import Image from "next/image";
import styles from "./style.module.scss";

const PoetryHero = () => {
  return (
    <main className={styles.main}>
      <div className={styles.plane}>
        <Image src={Img1} alt="..." width={300} />
        <Image src={Img2} alt="..." width={300} />
        <Image src={Img3} alt="..." width={225} />
      </div>
      <div className={styles.plane}>
        <Image src={Img8} alt="image" width={250} />
        <Image src={Img5} alt="image" width={200} />
        <Image src={Img6} alt="image" width={225} />
      </div>
      <div className={styles.plane}>
        <Image src={Img7} alt="image" width={150} />
        <Image src={Img4} alt="image" width={200} />
      </div>
      <div className={styles.title}>
        <h1 className=" uppercase">Poetry</h1>
        <p>Art Shaped by Passion</p>
      </div>
    </main>
  );
};

export default PoetryHero;
