import React from 'react';
import BankBanner from '../../components/BankBanner/BankBanner';
import AssetSection from '../../components/AssetSection/AssetSection';
import Consumption from '../../components/Consumption/Consumption';
import CreditSection from '../../components/CreditSection/CreditSection';

// ⭐ 이 줄이 빠져있을 거예요! 경로가 맞는지 꼭 확인하세요.
import styles from './Main.module.css'; 

const Main = () => {
    return (
        <div className={styles.mainPage}>
            <BankBanner />
            <AssetSection />
            <Consumption />
            <CreditSection />
        </div>
    );
};

export default Main; // 아까 해결한 export default!