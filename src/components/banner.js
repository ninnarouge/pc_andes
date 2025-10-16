import React from 'react';
import Container from 'react-bootstrap/Container';

function BannerInicio(){
    console.log('Componente banner montado.')
    return (
        <div className='row mt-3'>
          <div className='col-lg-12'>
            <img src='https://www.telegaertner.com/fileadmin/user_upload/Wissensdatenbank/Basiswissen_Netzwerktechnik/Basiswissen-Header.jpg' style={{width: '100%'}}></img>
          </div>
        </div>
    );
}

export default BannerInicio;