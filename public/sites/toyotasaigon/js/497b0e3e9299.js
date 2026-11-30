
    function openModalBooking(){
        $('#modalBooking').modal('show');
    }
    $(document).ready(function () {   
        $('.form-booking .btn-sent').on('click touch', function () {
            sendContactUs('.form-booking', 'Đăng ký nhận báo giá', 'Đăng ký nhận báo giá thành công. Chúng tôi sẽ liên hệ với bạn ngay', 'Đăng ký không thành công. Vui lòng thử lại');
        }); 
        $('.form-testdrive .btn-sent').on('click touch', function () {
            sendContactUs('.form-testdrive', 'Đăng ký lái thử', 'Đăng ký lái thử thành công. Chúng tôi sẽ liên hệ với bạn ngay', 'Đăng ký không thành công. Vui lòng thử lại');
        });  
    });
