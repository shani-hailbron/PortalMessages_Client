import Http from '../../utils/Http';
import { SERVICES } from '../../utils/Dec';

export function getUserDetails() {
    return Http.get(SERVICES.IWAF_USER.URL + SERVICES.IWAF_USER.METHODS.GET_USER_DETAILS);
}
