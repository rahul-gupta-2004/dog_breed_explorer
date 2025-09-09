import axios from 'axios'

const fetchDogBreeds = async () => {
    try {
        const response = await axios.get('https://dogapi.dog/api/v2/breeds');

        return response.data.data || [];

        // console.log(response);

    } catch (error) {
        console.error(error);
        return [];
    }
}

export default fetchDogBreeds;