import { LightningElement, api } from 'lwc';
import makeCallout from '@salesforce/apex/CalloutOpenAPI.makeCallout';

const COLUMNS = [
    { label: 'Name', fieldName: 'kindername' },
    { label: 'Address', fieldName: 'addr' }
];

const SIDO_OPTIONS = [
    { label: '서울특별시', value: '11' },
    { label: '부산광역시', value: '26' },
    { label: '대구광역시', value: '27' },
    { label: '인천광역시', value: '28' },
    { label: '광주광역시', value: '29' },
    { label: '대전광역시', value: '30' },
    { label: '울산광역시', value: '31' },
    { label: '세종특별자치시', value: '36' },
    { label: '경기도', value: '41' },
    { label: '충청북도', value: '43' },
    { label: '충청남도', value: '44' },
    { label: '전라남도', value: '46' },
    { label: '경상북도', value: '47' },
    { label: '경상남도', value: '48' },
    { label: '제주특별자치도', value: '50' },
    { label: '강원특별자치도', value: '51' },
    { label: '전북특별자치도', value: '52' }
];

const SGG_OPTIONS = [
    { label: '중구', value: '11140' },
    { label: '영등포구', value: '11560' },
    { label: '중랑구', value: '11260' },
    { label: '은평구', value: '11380' },
    { label: '금천구', value: '11545' },
    { label: '동작구', value: '11590' },
    { label: '강남구', value: '11680' },
    { label: '종로구', value: '11110' },
    { label: '용산구', value: '11170' },
    { label: '광진구', value: '11215' },
    { label: '양천구', value: '11470' },
    { label: '관악구', value: '11620' },
    { label: '서대문구', value: '11410' },
    { label: '마포구', value: '11440' },
    { label: '성동구', value: '11200' },
    { label: '강북구', value: '11305' },
    { label: '서초구', value: '11650' },
    { label: '송파구', value: '11710' },
    { label: '강동구', value: '11740' },
    { label: '성북구', value: '11290' },
    { label: '도봉구', value: '11320' },
    { label: '노원구', value: '11350' },
    { label: '강서구', value: '11500' },
    { label: '구로구', value: '11530' },
    { label: '동대문구', value: '11230' },
    { label: '부산진구', value: '26230' },
    { label: '기장군', value: '26710' },
    { label: '서구', value: '26140' },
    { label: '연제구', value: '26470' },
    { label: '사하구', value: '26380' },
    { label: '강서구', value: '26440' },
    { label: '동구', value: '26170' },
    { label: '중구', value: '26110' },
    { label: '동래구', value: '26260' },
    { label: '수영구', value: '26500' },
    { label: '금정구', value: '26410' },
    { label: '사상구', value: '26530' },
    { label: '남구', value: '26290' },
    { label: '영도구', value: '26200' },
    { label: '해운대구', value: '26350' },
    { label: '북구', value: '26320' },
    { label: '달성군', value: '27710' },
    { label: '남구', value: '27200' },
    { label: '서구', value: '27170' },
    { label: '군위군', value: '27720' },
    { label: '달서구', value: '27290' },
    { label: '수성구', value: '27260' },
    { label: '중구', value: '27110' },
    { label: '북구', value: '27230' },
    { label: '동구', value: '27140' },
    { label: '세종특별자치시', value: '36110' },
    { label: '수원시 장안구', value: '41111' },
    { label: '파주시', value: '41480' },
    { label: '의정부시', value: '41150' },
    { label: '남양주시', value: '41360' },
    { label: '화성시', value: '41590' },
    { label: '서귀포시', value: '50130' },
    { label: '제주시', value: '50110' },
    { label: '춘천시', value: '51110' },
    { label: '강릉시', value: '51150' },
    { label: '전주시 완산구', value: '52111' },
    { label: '전주시 덕진구', value: '52113' }
];

export default class KinderInfoRenderer extends LightningElement {
    _value = {};

    @api
    get value() {
        return this._value;
    }
    set value(val) {
        this._value = val;
        if (val) {
            this.sidoCode = val.sidoCode ?? '';
            this.sggCode = val.sggCode ?? '';
        }
    }

    sidoCode = '';
    sggCode = '';
    isLoading = false;
    hasSearched = false;
    kinderItems = [];
    columns = COLUMNS;
    sidoOptions = SIDO_OPTIONS;
    mapOptions = { disableDefaultUI: true };

    get filteredSggOptions() {
        if (!this.sidoCode) return SGG_OPTIONS;
        return SGG_OPTIONS.filter(opt => opt.value.startsWith(this.sidoCode));
    }

    get count() {
        return this.kinderItems.length;
    }

    get hasResults() {
        return this.hasSearched && !this.isLoading && this.kinderItems.length > 0;
    }

    get showNoResults() {
        return this.hasSearched && !this.isLoading && this.kinderItems.length === 0;
    }

    get mapMarkers() {
        return this.kinderItems.map(item => ({
            location: { City: item.addr }
        }));
    }

    handleSidoChange(event) {
        this.sidoCode = event.target.value;
        this.sggCode = '';
        this.hasSearched = false;
        this.kinderItems = [];
    }

    handleSggChange(event) {
        this.sggCode = event.target.value;
        this.hasSearched = false;
        this.kinderItems = [];
    }

    handleSearch() {
        if (!this.sidoCode || !this.sggCode) return;
        this.isLoading = true;
        this.hasSearched = false;
        this.kinderItems = [];

        makeCallout({ sd: this.sidoCode, sgg: this.sggCode })
            .then(result => {
                this.kinderItems = result?.kinderInfo ?? [];
                this.hasSearched = true;
                this.isLoading = false;
            })
            .catch(() => {
                this.kinderItems = [];
                this.hasSearched = true;
                this.isLoading = false;
            });
    }
}
