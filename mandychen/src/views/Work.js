import classname from 'classnames';
import React from 'react';
import ScrollSnap from 'scroll-snap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLongArrowAltRight } from '@fortawesome/free-solid-svg-icons';

function callback() {
    console.log('snapped')
}

class Work extends React.Component  {

    container = React.createRef()

    bindScrollSnap() {
        const element = this.container.current
        const snapElement = new ScrollSnap(element, {
        snapDestinationY: '90%',
        })

        snapElement.bind(callback)
    }

    componentDidMount() {
        this.bindScrollSnap()
    }

    render() {
        return (
            <div 
            id="container" ref={this.container}
            className={
                classname(
                    "Work",
                    "container"
                )
            }>
                <div className="flex justify-center items-center relative pt-8 md:pt-16">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">1</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Social Media Management</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Plan monthly calendars for social media platform posting</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Design brand content for stories and feed</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Engage with followers</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Plan marketing campaigns for new releases</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6 pb-8">Build community with other small, independent brands</div>
                    </div>
                </div>

                <div className="flex justify-center items-center relative pt-8 md:pt-16">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">2</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Email Design</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Create eye-catching email content released to subscribers</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Converting viewership to orders</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Generate nearly $4000 in revenue in one month period through email marketing</div>
                        <div class="text-center px-6 pb-8"><a href="https://portfolium.com/MandyChen5"><FontAwesomeIcon  className="text-4xl text-secondary" icon={faLongArrowAltRight} /></a></div>
                    </div>
                </div>
                
                <div className="flex justify-center items-center relative pt-8 md:pt-16">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">3</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Writing</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Written for brand' "About Us" pages, blog writings, social media copy, and product descriptions</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">(I was also an English tutor for 2 years+ at a community college!)</div>
                        <div class="text-center px-6 pb-8"><a href="https://portfolium.com/MandyChen5"><FontAwesomeIcon  className="text-4xl text-secondary" icon={faLongArrowAltRight} /></a></div>
                    </div>
                </div>

                <div className="flex justify-center items-center relative pt-8 md:pt-16">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">4</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Content Creation</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Creating branded assets for website banners, newsletters, Instagram stories and posts, and other media platforms</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">
                            Skills Used: <br></br>
                            Photoshop<br></br>
                            Illustrator<br></br>
                            Photography<br></br>
                            Video editing<br></br>
                        </div>
                        <div class="text-center px-6 pb-8"><a href="https://portfolium.com/MandyChen5"><FontAwesomeIcon  className="text-4xl text-secondary" icon={faLongArrowAltRight} /></a></div>
                    </div>
                </div>

                <div className="flex justify-center items-center relative pt-8 md:pt-16">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">5</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Shopify Experience</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Website maintenance within the Shopify e-commerce platform</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6 pb-8">
                            Skills Used: <br></br>
                            UX design<br></br>
                            Order fulfillment<br></br>
                            Customer engagement<br></br>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center items-center relative pt-8 md:pt-16 pb-4">
                    <div className="bg-light w-11/12 md:w-7/12">
                        <div className="px-12 pb-4">
                            <div className="text-6xl text-bold text-secondary text-center pt-2">6</div>
                            <div className="text-3xl text-bold text-secondary text-center pt-2 border-b-2 pb-4">Paid Advertisement</div>
                        </div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6">Scheduling paid advertisments for launches, restocks, and other campaigns</div>
                        <div className="md:text-xl text-secondary text-center py-4 px-6 pb-8">
                            Skills Used: <br></br>
                            Data analysis<br></br>
                            Targeted marketing<br></br>
                            Facebook Ads Manager<br></br>
                            A/B Testing<br></br>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Work;