export default function getFullResponseFromAPI(boolean) {
    return new Promise((resolve , reject) => {
        if(boolean){
          resolve({
              status: 200,
              body:true
          })
        }else{
            reject("Error: The fake API is not working currently")
        }
    });
}
